/**
 * Google Search Console client.
 *
 * Dormant by design. Nothing here runs, and no credential is read, until all
 * three env vars are set — see SEO_SETUP.md, step (f). `isGscConfigured()` is
 * the switch every caller checks first.
 *
 * Uses google-auth-library + fetch rather than the `googleapis` meta-package:
 * this needs exactly one endpoint, and googleapis pulls in the entire Google
 * API surface (~50MB) for it.
 */

import { JWT } from "google-auth-library";

/** Read-only is all the audit needs; never request write scope. */
const SCOPES = ["https://www.googleapis.com/auth/webmasters.readonly"];

const SEARCH_ANALYTICS_ENDPOINT = "https://www.googleapis.com/webmasters/v3";

export interface SearchAnalyticsRow {
  page: string;
  query: string;
  clicks: number;
  impressions: number;
  /** 0–1, as Google reports it. */
  ctr: number;
  /** Average position; lower is better. */
  position: number;
}

export interface DateRange {
  /** YYYY-MM-DD */
  startDate: string;
  /** YYYY-MM-DD */
  endDate: string;
}

export class GscError extends Error {
  readonly status: number | null;
  readonly hint: string;

  constructor(message: string, status: number | null, hint: string) {
    super(message);
    this.name = "GscError";
    this.status = status;
    this.hint = hint;
  }
}

function readEnv(name: string): string | null {
  const value = process.env[name]?.trim();
  return value ? value : null;
}

/**
 * True only when every credential is present. The audit endpoint returns
 * `not_configured` rather than throwing when this is false, so the route is
 * safe to deploy and call before Search Console exists.
 */
export function isGscConfigured(): boolean {
  return (
    readEnv("GSC_CLIENT_EMAIL") !== null &&
    readEnv("GSC_PRIVATE_KEY") !== null &&
    readEnv("GSC_SITE_URL") !== null
  );
}

/**
 * The service account key as pasted into a Vercel env var.
 *
 * Vercel stores the newlines in a PEM body as the two characters `\` and `n`.
 * Left unconverted, the JWT signer fails with an opaque "error:1E08010C:
 * DECODER routines::unsupported", which is a genuinely miserable thing to
 * debug — hence this one line.
 */
function normalisePrivateKey(raw: string): string {
  return raw.replace(/\\n/g, "\n");
}

function getClient(): JWT {
  const email = readEnv("GSC_CLIENT_EMAIL");
  const key = readEnv("GSC_PRIVATE_KEY");

  if (!email || !key) {
    throw new GscError(
      "GSC credentials are not configured.",
      null,
      "Set GSC_CLIENT_EMAIL and GSC_PRIVATE_KEY — see SEO_SETUP.md step (f).",
    );
  }

  return new JWT({
    email,
    key: normalisePrivateKey(key),
    scopes: SCOPES,
  });
}

/** The property to query, e.g. `sc-domain:smartcareclinic.ae`. */
export function getGscSiteUrl(): string {
  const site = readEnv("GSC_SITE_URL");

  if (!site) {
    throw new GscError(
      "GSC_SITE_URL is not set.",
      null,
      "Set GSC_SITE_URL to sc-domain:smartcareclinic.ae — see SEO_SETUP.md step (f).",
    );
  }

  return site;
}

interface ApiRow {
  keys?: string[];
  clicks?: number;
  impressions?: number;
  ctr?: number;
  position?: number;
}

/**
 * Page × query performance for a date range.
 *
 * Returns an empty array for a property with no data yet — a brand-new
 * Search Console property reports nothing for its first few days, and that is
 * a normal state, not an error.
 */
export async function fetchSearchAnalytics({
  startDate,
  endDate,
}: DateRange): Promise<SearchAnalyticsRow[]> {
  const client = getClient();
  const site = getGscSiteUrl();
  const endpoint =
    `${SEARCH_ANALYTICS_ENDPOINT}/sites/${encodeURIComponent(site)}` +
    `/searchAnalytics/query`;

  let token: string | null | undefined;
  try {
    const accessToken = await client.getAccessToken();
    token = typeof accessToken === "string" ? accessToken : accessToken.token;
  } catch (error) {
    throw new GscError(
      `Could not obtain a Google access token: ${
        error instanceof Error ? error.message : String(error)
      }`,
      null,
      "Check GSC_PRIVATE_KEY was pasted whole, including the BEGIN/END lines.",
    );
  }

  if (!token) {
    throw new GscError(
      "Google returned an empty access token.",
      null,
      "Re-check the service account key in GSC_CLIENT_EMAIL / GSC_PRIVATE_KEY.",
    );
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      startDate,
      endDate,
      dimensions: ["page", "query"],
      rowLimit: 5000,
      dataState: "final",
    }),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");

    // The failures worth naming, because each has a different fix.
    const hint =
      response.status === 403
        ? `The service account cannot read this property. Add ${
            readEnv("GSC_CLIENT_EMAIL") ?? "the service account email"
          } as a Restricted user in Search Console — SEO_SETUP.md step (g).`
        : response.status === 404
          ? `No Search Console property matches GSC_SITE_URL ("${site}"). A Domain property must be written as sc-domain:example.com.`
          : response.status === 429
            ? "Search Console API quota exceeded. The audit runs monthly, so this usually means something else is querying the same project — retry tomorrow."
            : response.status >= 500
              ? "Search Console is returning a server error. This is transient; retry later."
              : "Check GSC_SITE_URL and the service account's access.";

    throw new GscError(
      `Search Console API returned ${response.status}: ${body.slice(0, 400)}`,
      response.status,
      hint,
    );
  }

  const payload: unknown = await response.json();
  const rows =
    typeof payload === "object" && payload !== null && "rows" in payload
      ? (payload as { rows?: ApiRow[] }).rows
      : undefined;

  if (!Array.isArray(rows)) return [];

  return rows.flatMap<SearchAnalyticsRow>((row) => {
    const [page, query] = row.keys ?? [];
    if (!page || !query) return [];

    return [
      {
        page,
        query,
        clicks: row.clicks ?? 0,
        impressions: row.impressions ?? 0,
        ctr: row.ctr ?? 0,
        position: row.position ?? 0,
      },
    ];
  });
}

/** The 28 days ending yesterday — GSC data lags roughly two days. */
export function lastNDays(days: number, today = new Date()): DateRange {
  const end = new Date(today);
  end.setUTCDate(end.getUTCDate() - 1);

  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - (days - 1));

  const iso = (date: Date): string => date.toISOString().slice(0, 10);
  return { startDate: iso(start), endDate: iso(end) };
}
