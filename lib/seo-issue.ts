/**
 * Writes the audit up as a GitHub issue.
 *
 * The issue is the deliverable: current vs proposed side by side, the metrics
 * that motivated each change, and a paste-ready lib/services.ts snippet — so
 * accepting a proposal is a copy, a read, and a commit.
 */

import type { AuditReport, ServiceOpportunity } from "@/lib/seo-audit";
import type { ServiceProposal } from "@/lib/seo-proposals";
import { getService, type Service } from "@/lib/services";

export function isGithubConfigured(): boolean {
  return Boolean(
    process.env.GITHUB_TOKEN?.trim() && process.env.GITHUB_REPO?.trim(),
  );
}

function pct(value: number): string {
  return `${(value * 100).toFixed(2)}%`;
}

function queryTable(
  heading: string,
  queries: ServiceOpportunity["strikingDistance"],
): string {
  if (queries.length === 0) return "";

  const rows = queries.map(
    (q) =>
      `| ${q.query} | ${q.impressions} | ${q.clicks} | ${pct(q.ctr)} | ${q.position.toFixed(1)} |`,
  );

  return [
    `**${heading}**`,
    "",
    "| Query | Impressions | Clicks | CTR | Position |",
    "| --- | ---: | ---: | ---: | ---: |",
    ...rows,
    "",
  ].join("\n");
}

/** A paste-ready SERVICE_SEO fragment for the accepted fields. */
function servicesSnippet(service: Service, proposal: ServiceProposal): string {
  const keywords = [...service.keywords, ...proposal.keywords];
  const quoted = keywords.map((k) => `      ${JSON.stringify(k)},`).join("\n");
  const description = proposal.metaDescription ?? service.metaDescription;

  return [
    "```ts",
    "// lib/services.ts — SERVICE_SEO",
    `  ${JSON.stringify(service.slug)}: {`,
    `    seoTitle: ${JSON.stringify(service.seoTitle)},`,
    "    metaDescription:",
    `      ${JSON.stringify(description)},`,
    "    keywords: [",
    quoted,
    "    ],",
    `    lastUpdated: ${JSON.stringify(new Date().toISOString().slice(0, 10))},`,
    "  },",
    "```",
  ].join("\n");
}

/** New FAQs belong in the clinical catalogue, not the SEO layer. */
function faqSnippet(service: Service, proposal: ServiceProposal): string {
  if (proposal.faqs.length === 0) return "";

  const entries = proposal.faqs
    .map(
      (faq) =>
        [
          "      {",
          `        q: ${JSON.stringify(faq.question)},`,
          `        a: ${JSON.stringify(faq.answer)},`,
          "      },",
        ].join("\n"),
    )
    .join("\n");

  return [
    "",
    "**New FAQs** — append to `faqs` in `lib/aesthetics-data.ts` (they render on",
    "the page and feed the FAQPage schema from the same array):",
    "",
    "```ts",
    `// lib/aesthetics-data.ts — TREATMENTS[${JSON.stringify(service.slug)}].faqs`,
    entries,
    "```",
  ].join("\n");
}

function serviceSection(
  opportunity: ServiceOpportunity,
  proposal: ServiceProposal | undefined,
): string {
  const service = getService(opportunity.slug);
  if (!service) return "";

  const parts: string[] = [
    `## ${service.name} — \`${service.path}\``,
    "",
    `${opportunity.totals.impressions} impressions · ${opportunity.totals.clicks} clicks · ` +
      `CTR ${pct(opportunity.totals.ctr)} · average position ` +
      `${opportunity.totals.averagePosition.toFixed(1)} · ` +
      `${opportunity.totals.queryCount} queries`,
    "",
    queryTable("Seen often, rarely clicked", opportunity.highImpressionLowCtr),
    queryTable("Striking distance (position 8–20)", opportunity.strikingDistance),
    queryTable("Ranking for things the page doesn't address", opportunity.uncoveredQueries),
  ];

  if (!proposal) {
    parts.push("_No proposal generated for this page._", "");
    return parts.filter(Boolean).join("\n");
  }

  parts.push(
    "### Proposed",
    "",
    proposal.rationale ? `> ${proposal.rationale}` : "",
    "",
    "**Meta description**",
    "",
    `- Current (${service.metaDescription.length} chars): ${service.metaDescription}`,
    proposal.metaDescription
      ? `- Proposed (${proposal.metaDescription.length} chars): ${proposal.metaDescription}`
      : "- Proposed: _no change suggested_",
    "",
  );

  if (proposal.keywords.length > 0) {
    parts.push(
      "**New keywords**",
      "",
      ...proposal.keywords.map((k) => `- \`${k}\``),
      "",
    );
  }

  parts.push(servicesSnippet(service, proposal), faqSnippet(service, proposal), "");

  return parts.filter((part) => part !== "").join("\n");
}

export function buildIssueBody(
  report: AuditReport,
  proposals: ServiceProposal[],
): string {
  const bySlug = new Map(proposals.map((p) => [p.slug, p]));

  const header = [
    "Generated automatically by `/api/seo-audit` from Google Search Console data.",
    "",
    `**Period:** ${report.range.startDate} → ${report.range.endDate}`,
    `**Rows analysed:** ${report.rowCount}`,
    `**Pages with opportunities:** ${report.opportunities.length}`,
    "",
    "Nothing here has been applied. Every proposal is a suggestion to review —",
    "this is regulated medical advertising, so read the copy before committing it.",
    "",
    "---",
    "",
  ].join("\n");

  const sections = report.opportunities
    .map((opportunity) => serviceSection(opportunity, bySlug.get(opportunity.slug)))
    .filter(Boolean)
    .join("\n---\n\n");

  const footer =
    report.unmatchedPages.length > 0
      ? [
          "",
          "---",
          "",
          "### Pages with traffic that aren't in `lib/services.ts`",
          "",
          ...report.unmatchedPages.map((path) => `- \`${path}\``),
        ].join("\n")
      : "";

  return `${header}${sections}${footer}`;
}

export interface IssueResult {
  url: string;
  number: number;
}

/**
 * Create the issue. Throws with a readable message — the route catches it and
 * still returns the report, so a GitHub failure never loses the analysis.
 */
export async function createGithubIssue(
  title: string,
  body: string,
): Promise<IssueResult> {
  const token = process.env.GITHUB_TOKEN?.trim();
  const repo = process.env.GITHUB_REPO?.trim();

  if (!token || !repo) {
    throw new Error("GITHUB_TOKEN and GITHUB_REPO must both be set.");
  }

  if (!/^[^/\s]+\/[^/\s]+$/.test(repo)) {
    throw new Error(`GITHUB_REPO must be "owner/name" — got "${repo}".`);
  }

  const response = await fetch(`https://api.github.com/repos/${repo}/issues`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
    },
    // GitHub rejects bodies over 65536 characters.
    body: JSON.stringify({ title, body: body.slice(0, 65000) }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    const hint =
      response.status === 401
        ? "GITHUB_TOKEN is invalid or expired."
        : response.status === 403 || response.status === 404
          ? `The token cannot open issues on "${repo}". A fine-grained PAT needs Issues: Read and write on that repository.`
          : "";
    throw new Error(
      `GitHub returned ${response.status}. ${hint} ${detail.slice(0, 300)}`.trim(),
    );
  }

  const payload = (await response.json()) as { html_url?: string; number?: number };

  return {
    url: payload.html_url ?? `https://github.com/${repo}/issues`,
    number: payload.number ?? 0,
  };
}
