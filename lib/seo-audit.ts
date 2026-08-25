/**
 * Turns raw Search Console rows into the three things worth acting on.
 *
 * Pure functions over data — no network, no env vars, no side effects — so
 * this is the part that can be reasoned about and tested without credentials.
 */

import {
  SERVICES,
  getServiceByPath,
  serviceCoverageText,
  type Service,
} from "@/lib/services";
import type { SearchAnalyticsRow } from "@/lib/gsc";

/** Impressions above which a poor CTR is a real signal rather than noise. */
export const HIGH_IMPRESSION_THRESHOLD = 100;
/** Below this click-through rate, the listing is being seen and skipped. */
export const LOW_CTR_THRESHOLD = 0.02;
/** Positions 8–20: page one is within reach without new content. */
export const STRIKING_DISTANCE_MIN = 8;
export const STRIKING_DISTANCE_MAX = 20;

export interface QueryMetrics {
  query: string;
  clicks: number;
  impressions: number;
  /** 0–1. */
  ctr: number;
  position: number;
}

export interface ServiceOpportunity {
  slug: string;
  name: string;
  path: string;
  /** Totals across every query for this page. */
  totals: {
    clicks: number;
    impressions: number;
    ctr: number;
    /** Impression-weighted, so a long tail of one-off queries can't skew it. */
    averagePosition: number;
    queryCount: number;
  };
  /** Seen a lot, clicked rarely — usually a title or description problem. */
  highImpressionLowCtr: QueryMetrics[];
  /** Ranking 8–20 — usually an on-page coverage problem. */
  strikingDistance: QueryMetrics[];
  /** Ranking for something the page never actually says. */
  uncoveredQueries: QueryMetrics[];
}

export interface AuditReport {
  range: { startDate: string; endDate: string };
  rowCount: number;
  /** Pages that matched a service, worst-performing first. */
  opportunities: ServiceOpportunity[];
  /** Rows whose page matched no service — informational only. */
  unmatchedPages: string[];
}

/**
 * A GSC `page` is an absolute URL; services are keyed by path. Query strings
 * and trailing slashes are stripped so `?utm_source=...` variants collapse
 * onto the page they belong to.
 */
function pathOf(pageUrl: string): string | null {
  try {
    return new URL(pageUrl).pathname.replace(/\/+$/, "") || "/";
  } catch {
    return null;
  }
}

/**
 * Whether the page already addresses a query.
 *
 * Deliberately crude: every significant word of the query must appear
 * somewhere in the page's own text. Crude in the safe direction — it
 * over-reports coverage rather than proposing content that already exists.
 */
function isCovered(query: string, coverage: string): boolean {
  const STOP_WORDS = new Set([
    "a", "an", "and", "are", "at", "be", "best", "can", "do", "does", "for",
    "how", "i", "in", "is", "it", "me", "my", "near", "of", "on", "or", "the",
    "to", "what", "when", "where", "which", "who", "why", "with", "you",
    "your",
  ]);

  const words = query
    .toLowerCase()
    .split(/[^a-z0-9']+/)
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word));

  if (words.length === 0) return true;

  return words.every((word) => coverage.includes(word));
}

function byImpressionsDesc(a: QueryMetrics, b: QueryMetrics): number {
  return b.impressions - a.impressions;
}

/** How many queries of each kind to carry into the report and the prompt. */
const MAX_QUERIES_PER_BUCKET = 10;

export function analyzeOpportunities(
  rows: SearchAnalyticsRow[],
  range: { startDate: string; endDate: string },
): AuditReport {
  const byService = new Map<string, { service: Service; rows: SearchAnalyticsRow[] }>();
  const unmatched = new Set<string>();

  for (const row of rows) {
    const path = pathOf(row.page);
    if (!path) continue;

    const service = getServiceByPath(path);
    if (!service) {
      unmatched.add(path);
      continue;
    }

    const bucket = byService.get(service.slug);
    if (bucket) {
      bucket.rows.push(row);
    } else {
      byService.set(service.slug, { service, rows: [row] });
    }
  }

  const opportunities: ServiceOpportunity[] = [];

  for (const { service, rows: serviceRows } of byService.values()) {
    const coverage = serviceCoverageText(service);

    const clicks = serviceRows.reduce((sum, row) => sum + row.clicks, 0);
    const impressions = serviceRows.reduce((sum, row) => sum + row.impressions, 0);
    const weightedPosition = serviceRows.reduce(
      (sum, row) => sum + row.position * row.impressions,
      0,
    );

    const metrics: QueryMetrics[] = serviceRows.map((row) => ({
      query: row.query,
      clicks: row.clicks,
      impressions: row.impressions,
      ctr: row.ctr,
      position: row.position,
    }));

    const highImpressionLowCtr = metrics
      .filter(
        (m) =>
          m.impressions > HIGH_IMPRESSION_THRESHOLD && m.ctr < LOW_CTR_THRESHOLD,
      )
      .sort(byImpressionsDesc)
      .slice(0, MAX_QUERIES_PER_BUCKET);

    const strikingDistance = metrics
      .filter(
        (m) =>
          m.position >= STRIKING_DISTANCE_MIN &&
          m.position <= STRIKING_DISTANCE_MAX,
      )
      .sort(byImpressionsDesc)
      .slice(0, MAX_QUERIES_PER_BUCKET);

    const uncoveredQueries = metrics
      .filter((m) => !isCovered(m.query, coverage))
      .sort(byImpressionsDesc)
      .slice(0, MAX_QUERIES_PER_BUCKET);

    // A page with nothing in any bucket is performing fine — don't spend LLM
    // tokens proposing changes to it.
    if (
      highImpressionLowCtr.length === 0 &&
      strikingDistance.length === 0 &&
      uncoveredQueries.length === 0
    ) {
      continue;
    }

    opportunities.push({
      slug: service.slug,
      name: service.name,
      path: service.path,
      totals: {
        clicks,
        impressions,
        ctr: impressions > 0 ? clicks / impressions : 0,
        averagePosition: impressions > 0 ? weightedPosition / impressions : 0,
        queryCount: serviceRows.length,
      },
      highImpressionLowCtr,
      strikingDistance,
      uncoveredQueries,
    });
  }

  // Most impressions first: the page with the most people seeing it and not
  // clicking is where a rewrite is worth the most.
  opportunities.sort((a, b) => b.totals.impressions - a.totals.impressions);

  return {
    range,
    rowCount: rows.length,
    opportunities,
    unmatchedPages: [...unmatched].sort(),
  };
}

/** Services with no Search Console rows at all — usually not yet indexed. */
export function servicesWithNoData(report: AuditReport): string[] {
  const seen = new Set(report.opportunities.map((o) => o.slug));
  return SERVICES.filter((s) => !seen.has(s.slug)).map((s) => s.slug);
}
