/**
 * Turns an opportunity into a concrete, reviewable content proposal.
 *
 * Proposals are never applied automatically — they land in a GitHub issue for
 * a human to accept or reject. That is deliberate: this is medical
 * advertising copy in a regulated market, and the failure mode of an
 * unreviewed automatic edit is a DHA compliance problem, not a bad ranking.
 */

import Anthropic from "@anthropic-ai/sdk";
import type { Service } from "@/lib/services";
import type { ServiceOpportunity } from "@/lib/seo-audit";

/** As specified by the operator. */
const MODEL = "claude-sonnet-4-6";
const MAX_TOKENS = 4096;
const META_DESCRIPTION_LIMIT = 155;

export interface ProposedFaq {
  question: string;
  answer: string;
}

export interface ServiceProposal {
  slug: string;
  metaDescription: string | null;
  faqs: ProposedFaq[];
  keywords: string[];
  /** Why the model made these changes; shown in the issue for review. */
  rationale: string | null;
}

export function isAnthropicConfigured(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY?.trim());
}

const SYSTEM_PROMPT = `You write SEO copy for Smart Care Polyclinic, a DHA-licensed multi-specialty clinic in Deira, Dubai.

You are given one service page, its current SEO content, and Search Console data showing which queries it is seen for. Propose improvements.

Hard content rules — these are UAE medical advertising regulations, not style preferences:
- UK English throughout.
- Never guarantee or promise a result. No "guaranteed", "permanent removal", "100%", "cure".
- No superlatives about the clinic. No "best", "leading", "number one", "top-rated".
- No before/after claims, no patient testimonials, no comparisons to other clinics.
- Prices may only ever be quoted as "from AED X". Never "cheapest" or "lowest price".
- Do not invent facts: no new prices, durations, doctor names, certifications or equipment. Only rephrase and reorganise what you are given.
- Local intent matters: Dubai and Deira should appear naturally where they fit.

Output rules:
- Reply with a single JSON object and nothing else. No prose, no markdown fences.
- Shape: {"metaDescription": string|null, "faqs": [{"question": string, "answer": string}], "keywords": [string], "rationale": string}
- metaDescription: at most ${META_DESCRIPTION_LIMIT} characters, or null if the current one is already good.
- faqs: at most 3, and only questions the page does not already answer. Answers 2-4 sentences.
- keywords: at most 5, and only ones not already in the list you are given.
- rationale: one or two sentences on what you changed and why.`;

function buildUserPrompt(
  service: Service,
  opportunity: ServiceOpportunity,
): string {
  const asLines = (
    label: string,
    queries: ServiceOpportunity["strikingDistance"],
  ): string => {
    if (queries.length === 0) return `${label}: none`;
    const lines = queries.map(
      (q) =>
        `  - "${q.query}" — ${q.impressions} impressions, ${q.clicks} clicks, ` +
        `CTR ${(q.ctr * 100).toFixed(1)}%, avg position ${q.position.toFixed(1)}`,
    );
    return `${label}:\n${lines.join("\n")}`;
  };

  return [
    `SERVICE: ${service.name} (${service.slug})`,
    `PAGE: ${service.path}`,
    `PRICE: ${service.priceAED === null ? "not published" : `from AED ${service.priceAED} ${service.priceUnit ?? ""}`.trim()}`,
    `DURATION: ${service.duration ?? "booked by appointment"}`,
    "",
    `CURRENT SEO TITLE: ${service.seoTitle}`,
    `CURRENT META DESCRIPTION (${service.metaDescription.length} chars): ${service.metaDescription}`,
    `CURRENT KEYWORDS: ${service.keywords.join(", ")}`,
    `CURRENT FAQ QUESTIONS: ${service.faqs.map((f) => f.question).join(" | ")}`,
    "",
    `WHAT THE PAGE SAYS: ${service.longDescription}`,
    "",
    `PERFORMANCE over the period — ${opportunity.totals.impressions} impressions, ` +
      `${opportunity.totals.clicks} clicks, CTR ${(opportunity.totals.ctr * 100).toFixed(2)}%, ` +
      `average position ${opportunity.totals.averagePosition.toFixed(1)} across ` +
      `${opportunity.totals.queryCount} queries.`,
    "",
    asLines(
      "SEEN OFTEN BUT RARELY CLICKED (fix the title/description)",
      opportunity.highImpressionLowCtr,
    ),
    "",
    asLines(
      "RANKING 8-20, PAGE ONE IS REACHABLE (strengthen on-page coverage)",
      opportunity.strikingDistance,
    ),
    "",
    asLines(
      "RANKING FOR THINGS THE PAGE NEVER ADDRESSES (candidates for new FAQs)",
      opportunity.uncoveredQueries,
    ),
  ].join("\n");
}

/**
 * Pull a JSON object out of a model response.
 *
 * Belt and braces: the prompt asks for bare JSON, but a stray ```json fence or
 * a leading sentence would otherwise fail the whole audit, so both are
 * tolerated. Returns null rather than throwing — one unparseable service
 * should not lose the other eleven.
 */
export function parseProposal(raw: string): Omit<ServiceProposal, "slug"> | null {
  let text = raw.trim();

  // Strip a markdown fence if one snuck in.
  const fenced = text.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/);
  if (fenced?.[1]) text = fenced[1].trim();

  // Otherwise fall back to the outermost braces.
  if (!text.startsWith("{")) {
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start === -1 || end <= start) return null;
    text = text.slice(start, end + 1);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return null;
  }

  if (typeof parsed !== "object" || parsed === null) return null;
  const object = parsed as Record<string, unknown>;

  const metaDescription =
    typeof object.metaDescription === "string" &&
    object.metaDescription.trim().length > 0
      ? object.metaDescription.trim().slice(0, META_DESCRIPTION_LIMIT)
      : null;

  const faqs: ProposedFaq[] = Array.isArray(object.faqs)
    ? object.faqs
        .flatMap((entry) => {
          if (typeof entry !== "object" || entry === null) return [];
          const faq = entry as Record<string, unknown>;
          return typeof faq.question === "string" && typeof faq.answer === "string"
            ? [{ question: faq.question.trim(), answer: faq.answer.trim() }]
            : [];
        })
        .slice(0, 3)
    : [];

  const keywords: string[] = Array.isArray(object.keywords)
    ? object.keywords
        .filter((k): k is string => typeof k === "string" && k.trim().length > 0)
        .map((k) => k.trim().toLowerCase())
        .slice(0, 5)
    : [];

  const rationale =
    typeof object.rationale === "string" && object.rationale.trim().length > 0
      ? object.rationale.trim()
      : null;

  return { metaDescription, faqs, keywords, rationale };
}

/**
 * One proposal per opportunity, sequentially.
 *
 * Sequential rather than parallel: at most a dozen services a month, and a
 * burst of parallel requests is the one thing likely to hit a rate limit on a
 * job that runs unattended.
 */
export async function proposeImprovements(
  pairs: { service: Service; opportunity: ServiceOpportunity }[],
): Promise<ServiceProposal[]> {
  if (!isAnthropicConfigured() || pairs.length === 0) return [];

  const client = new Anthropic();
  const proposals: ServiceProposal[] = [];

  for (const { service, opportunity } of pairs) {
    try {
      const response = await client.messages.create({
        model: MODEL,
        max_tokens: MAX_TOKENS,
        system: SYSTEM_PROMPT,
        thinking: { type: "adaptive" },
        messages: [{ role: "user", content: buildUserPrompt(service, opportunity) }],
      });

      const text = response.content
        .filter((block) => block.type === "text")
        .map((block) => block.text)
        .join("\n");

      const parsed = parseProposal(text);

      if (parsed) {
        proposals.push({ slug: service.slug, ...parsed });
      } else {
        console.error(
          `seo-proposals: could not parse a proposal for "${service.slug}"`,
        );
      }
    } catch (error) {
      // One failed service must not lose the rest of the report.
      console.error(
        `seo-proposals: request failed for "${service.slug}":`,
        error instanceof Error ? error.message : error,
      );
    }
  }

  return proposals;
}
