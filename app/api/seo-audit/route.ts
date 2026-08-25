/**
 * Monthly SEO audit.
 *
 * Deployed now, dormant until Search Console exists. The contract with the
 * operator is that calling this endpoint is always safe:
 *
 *   no CRON_SECRET match      → 401, nothing runs
 *   GSC env vars missing      → 200 {status:"not_configured"}, nothing runs
 *   GSC configured            → fetch 28 days → analyse → propose → file issue
 *
 * It never throws its way to a 500 on a foreseeable condition — a new property
 * with no data, a quota error and a GitHub failure are all reported as
 * outcomes, because a cron job that 500s is a job nobody looks at twice.
 */

import { NextResponse, type NextRequest } from "next/server";
import { fetchSearchAnalytics, isGscConfigured, lastNDays, GscError } from "@/lib/gsc";
import { analyzeOpportunities, servicesWithNoData } from "@/lib/seo-audit";
import {
  isAnthropicConfigured,
  proposeImprovements,
  type ServiceProposal,
} from "@/lib/seo-proposals";
import {
  buildIssueBody,
  createGithubIssue,
  isGithubConfigured,
} from "@/lib/seo-issue";
import { getService } from "@/lib/services";

// googleapis auth and the Anthropic SDK both need Node built-ins.
export const runtime = "nodejs";
// Twelve sequential LLM calls need considerably more than the 10s default.
// 60s is the Vercel Hobby ceiling; raise it on Pro if the report grows.
export const maxDuration = 60;
export const dynamic = "force-dynamic";

const ANALYSIS_WINDOW_DAYS = 28;

/**
 * The one day of the month the audit is allowed to do real work. Must match
 * the day in vercel.json's cron expression — if that schedule changes, change
 * this too, or the cron will fire and be skipped every time.
 */
const AUDIT_DAY_OF_MONTH = 1;

function unauthorized(): NextResponse {
  return NextResponse.json(
    { status: "unauthorized" },
    { status: 401, headers: { "Cache-Control": "no-store" } },
  );
}

/**
 * Constant-time-ish comparison. Not a defence against a serious attacker —
 * the secret is long and random — but it costs one function to not leak the
 * prefix length through timing.
 */
function secretMatches(provided: string, expected: string): boolean {
  if (provided.length !== expected.length) return false;

  let diff = 0;
  for (let i = 0; i < provided.length; i += 1) {
    diff |= provided.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return diff === 0;
}

export async function GET(request: NextRequest) {
  const expected = process.env.CRON_SECRET?.trim();

  // No secret configured means the endpoint is closed, not open.
  if (!expected) return unauthorized();

  const header = request.headers.get("authorization") ?? "";
  const provided = header.startsWith("Bearer ") ? header.slice(7).trim() : "";

  if (!provided || !secretMatches(provided, expected)) return unauthorized();

  // ------------------------------------------------------------- schedule
  // The monthly expression in vercel.json is not honoured on the Vercel Hobby
  // plan, which only guarantees a daily invocation — so the schedule is
  // enforced here rather than trusted. Without this the job would fetch GSC,
  // spend a dozen LLM calls and open a GitHub issue every single day.
  //
  // This runs before any of that, so a skipped day costs nothing. `?force=1`
  // bypasses it for the manual test in SEO_SETUP.md step (i); it is still
  // behind the bearer token, so it is not a public trigger.
  const forced = request.nextUrl.searchParams.get("force") === "1";
  const dayOfMonth = new Date().getUTCDate();

  if (!forced && dayOfMonth !== AUDIT_DAY_OF_MONTH) {
    return NextResponse.json(
      {
        status: "skipped",
        message:
          `The audit runs on day ${AUDIT_DAY_OF_MONTH} of the month; today is ` +
          `day ${dayOfMonth}. Append ?force=1 to run it now.`,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  // ---------------------------------------------------------------- dormant
  if (!isGscConfigured()) {
    return NextResponse.json(
      {
        status: "not_configured",
        message: "GSC env vars not set — see SEO_SETUP.md",
        missing: [
          ["GSC_CLIENT_EMAIL", process.env.GSC_CLIENT_EMAIL],
          ["GSC_PRIVATE_KEY", process.env.GSC_PRIVATE_KEY],
          ["GSC_SITE_URL", process.env.GSC_SITE_URL],
        ]
          .filter(([, value]) => !value)
          .map(([name]) => name),
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  // ------------------------------------------------------------------ fetch
  const range = lastNDays(ANALYSIS_WINDOW_DAYS);

  let rows;
  try {
    rows = await fetchSearchAnalytics(range);
  } catch (error) {
    if (error instanceof GscError) {
      return NextResponse.json(
        {
          status: "gsc_error",
          message: error.message,
          hint: error.hint,
          httpStatus: error.status,
          range,
        },
        // A GSC-side problem is reported, not raised: the cron log stays
        // readable and the operator gets the fix in the response body.
        { status: 200, headers: { "Cache-Control": "no-store" } },
      );
    }

    return NextResponse.json(
      {
        status: "error",
        message: error instanceof Error ? error.message : String(error),
        range,
      },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }

  // A property verified in the last day or two legitimately has no rows.
  if (rows.length === 0) {
    return NextResponse.json(
      {
        status: "no_data",
        message:
          "Search Console returned no rows for this period. That is expected " +
          "for a property verified in the last few days — data takes 2–3 days " +
          "to appear, and a new site takes longer to accumulate impressions.",
        range,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  // ---------------------------------------------------------------- analyse
  const report = analyzeOpportunities(rows, range);
  const noData = servicesWithNoData(report);

  if (report.opportunities.length === 0) {
    return NextResponse.json(
      {
        status: "no_opportunities",
        message:
          "Every service page with traffic is performing above the audit " +
          "thresholds. Nothing to propose.",
        range,
        rowCount: report.rowCount,
        servicesWithNoData: noData,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  }

  // --------------------------------------------------------------- propose
  let proposals: ServiceProposal[] = [];
  let proposalError: string | null = null;

  if (isAnthropicConfigured()) {
    const pairs = report.opportunities.flatMap((opportunity) => {
      const service = getService(opportunity.slug);
      return service ? [{ service, opportunity }] : [];
    });

    try {
      proposals = await proposeImprovements(pairs);
    } catch (error) {
      proposalError = error instanceof Error ? error.message : String(error);
    }
  } else {
    proposalError = "ANTHROPIC_API_KEY not set — metrics only, no proposals.";
  }

  // ------------------------------------------------------------------ file
  let issue: { url: string; number: number } | null = null;
  let issueError: string | null = null;

  if (isGithubConfigured()) {
    try {
      issue = await createGithubIssue(
        `SEO audit — ${range.startDate} to ${range.endDate}`,
        buildIssueBody(report, proposals),
      );
    } catch (error) {
      issueError = error instanceof Error ? error.message : String(error);
    }
  } else {
    issueError = "GITHUB_TOKEN / GITHUB_REPO not set — report returned inline only.";
  }

  return NextResponse.json(
    {
      status: "ok",
      range,
      rowCount: report.rowCount,
      opportunityCount: report.opportunities.length,
      proposalCount: proposals.length,
      issue,
      issueError,
      proposalError,
      servicesWithNoData: noData,
      report,
      proposals,
    },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
