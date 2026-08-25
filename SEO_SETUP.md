# SEO Setup

Two checklists. The first is what is true today, on the `.vercel.app` URL, with
no Search Console and no extra environment variables. The second is what to do
when `smartcareclinic.ae` is connected.

**Nothing in the LATER list requires a code change.** Every step is a domain
setting or an environment variable.

---

## NOW — before the domain is connected

**Configuration required: none.** Everything in Part A works on the current
deployment, and the audit endpoint is deliberately dormant until the variables
in the LATER list exist.

### How URLs resolve today

`getSiteUrl()` in `lib/site.ts` is the only place a site origin is decided:

| Condition | Origin used |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` is set | that value |
| otherwise, running on Vercel | `https://$VERCEL_URL` — the deployment's own hostname |
| otherwise | `http://localhost:3000` |

So the current deployment already emits correct, self-consistent canonicals,
Open Graph URLs, sitemap entries and JSON-LD `@id`s for whatever host it is
served from. Preview deployments describe themselves, not production.

### Verifying locally

```bash
pnpm dev
```

**1. Metadata.** Open <http://localhost:3000/aesthetics/hydrafacial> and view
source. In `<head>` you should find:

- `<title>HydraFacial in Dubai | Smart AI HydraFacial, Deira | Smart Care Polyclinic Dubai</title>`
- `<meta name="description" content="HydraFacial in Deira, Dubai on the AI-guided Alix platform — cleanse, extract and hydrate in one session, with no downtime. From AED 99.">`
- `<link rel="canonical" href="http://localhost:3000/aesthetics/hydrafacial">`
- `<meta property="og:locale" content="en_AE">`

**2. Sitemap.** <http://localhost:3000/sitemap.xml> — every `<loc>` should be
a `localhost:3000` URL, and each of the twelve `/aesthetics/*` entries should
carry a `<lastmod>` matching its `lastUpdated` in `lib/services.ts`.

**3. Robots.** <http://localhost:3000/robots.txt> — the `Sitemap:` line should
point at the same origin.

**4. Structured data.** Copy the page source of a treatment page into
<https://validator.schema.org>. Expect three nodes with no errors:
`MedicalProcedure` (with an `Offer` in AED), `FAQPage`, and `BreadcrumbList` —
plus the site-wide `MedicalClinic` node from the root layout. Google's own
checker is at <https://search.google.com/test/rich-results>, but it needs a
public URL, so it is only usable after deployment.

**5. FAQ parity.** Every question in the `FAQPage` markup must be visible on
the page. It is, by construction — `FaqSection` and the schema are built from
the same array — but this is the check to repeat if the page is ever
restructured, because mismatched FAQ markup is a manual-action risk.

### Where content lives

| What | File |
| --- | --- |
| Titles, meta descriptions, keywords, `lastUpdated` | `lib/services.ts` (`SERVICE_SEO`) |
| Treatment copy, FAQs, session time, related treatments | `lib/aesthetics-data.ts` |
| Prices | `lib/pricing.ts` |
| Device a treatment runs on | `lib/machines.ts` |
| Clinic name, address, phone, hours, socials | `lib/site.ts` |

`lib/services.ts` derives everything except the SEO fields, so a price is only
ever written once. Editing a price in `lib/pricing.ts` updates the page, the
`Offer` schema and the meta description together.

---

## LATER — when smartcareclinic.ae is connected

Do these in order. Steps (a) to (e) get the site indexed; (f) to (i) switch on
the monthly audit.

### a) Add the domain in Vercel

Vercel → project → **Settings → Domains** → add `smartcareclinic.ae`. Add the
DNS records Vercel shows you at your registrar. When it verifies, set it as the
**primary** domain so the `.vercel.app` URL redirects to it rather than serving
a duplicate copy of the site.

### b) Set the site URL and redeploy

Vercel → **Settings → Environment Variables**:

```
NEXT_PUBLIC_SITE_URL = https://smartcareclinic.ae
```

Apply it to Production (and Preview, if you want previews to claim the
production origin — usually you do not).

**Then redeploy.** This is not optional: the treatment pages are statically
generated, so the origin is baked into the HTML at build time. Changing the
variable without a redeploy leaves the old URLs in place.

> Use the exact form you will verify in Search Console. If you keep the `www.`
> host, set `https://www.smartcareclinic.ae` here and use that everywhere below.

### c) Verify the sitemap switched over

```
https://smartcareclinic.ae/sitemap.xml
https://smartcareclinic.ae/robots.txt
```

Every `<loc>` and the `Sitemap:` line must now read `smartcareclinic.ae`. If
they still show the `.vercel.app` host, the redeploy in (b) did not happen.

### d) Create the Search Console property

<https://search.google.com/search-console> → **Add property** → **Domain**
(the left-hand option, not URL prefix). Enter `smartcareclinic.ae`.

Google gives you a `TXT` record. Add it at your DNS registrar, wait for
propagation, then click **Verify**.

A Domain property covers `http`, `https`, `www` and every subdomain in one —
which is why it is the right choice here, and why the `GSC_SITE_URL` below uses
the `sc-domain:` form.

### e) Submit the sitemap

Search Console → **Sitemaps** → enter `sitemap.xml` → **Submit**.

Data takes 2–3 days to appear, and a new property needs a few weeks before the
audit has enough impressions to say anything useful.

### f) Google Cloud: service account for the API

1. <https://console.cloud.google.com> → create a project (or reuse one).
2. **APIs & Services → Library** → search **Google Search Console API** →
   **Enable**.
3. **APIs & Services → Credentials → Create credentials → Service account**.
   Name it something like `seo-audit`. No project role is needed — access is
   granted in Search Console, not IAM.
4. Open the service account → **Keys → Add key → Create new key → JSON**.
   A `.json` file downloads. It is a credential: do not commit it.

The JSON maps onto the environment variables like this:

| JSON field | Environment variable |
| --- | --- |
| `client_email` | `GSC_CLIENT_EMAIL` |
| `private_key` | `GSC_PRIVATE_KEY` |

Plus, set by hand:

```
GSC_SITE_URL = sc-domain:smartcareclinic.ae
```

> **The private key.** Paste the whole value including
> `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----`. Vercel stores
> the line breaks as literal `\n`; `lib/gsc.ts` converts them back. Both forms
> work — do not try to "fix" the escaping yourself.

> **`sc-domain:` prefix.** Required for a Domain property. If you created a URL
> prefix property in step (d) instead, use the full URL with a trailing slash:
> `https://smartcareclinic.ae/`.

### g) Give the service account access

Search Console → your property → **Settings → Users and permissions → Add user**.

Paste the `client_email` from the JSON — it looks like
`seo-audit@your-project.iam.gserviceaccount.com`. Set permission to
**Restricted**. That is read-only, which is all the audit needs.

Skipping this step is the most common failure: the credentials are valid, so
authentication succeeds, and the API then returns **403**. The endpoint reports
that with the exact fix in its `hint` field.

### h) The remaining environment variables

In Vercel → **Settings → Environment Variables**:

```
CRON_SECRET       = <a long random string>
ANTHROPIC_API_KEY = sk-ant-...
GITHUB_TOKEN      = github_pat_...
GITHUB_REPO       = shamasai/smartcare-prod-website
```

- **`CRON_SECRET`** — generate with `openssl rand -hex 32`. Vercel sends this
  automatically as the `Authorization: Bearer` header on its own cron
  invocations. Without it set, the endpoint returns 401 to everyone, including
  Vercel.
- **`ANTHROPIC_API_KEY`** — from <https://console.anthropic.com>. Without it the
  audit still runs and still files an issue; the issue contains metrics but no
  proposed copy.
- **`GITHUB_TOKEN`** — a **fine-grained** personal access token from
  <https://github.com/settings/personal-access-tokens>. Scope it to this one
  repository, with **Issues: Read and write**. Nothing else. Without it the
  report is returned in the HTTP response only.
- **`GITHUB_REPO`** — `owner/name`, no URL, no `.git`.

Redeploy after adding them.

### i) Test it manually

```bash
curl -H "Authorization: Bearer $CRON_SECRET" "https://smartcareclinic.ae/api/seo-audit?force=1"
```

**`?force=1` matters.** The endpoint only does real work on the 1st of the
month (see *The cron schedule* below). Without the flag, on any other day it
returns `{"status":"skipped"}` and stops — which is the correct behaviour, just
not a useful test. The flag is still behind the bearer token.

### j) What you should see

| When | Response |
| --- | --- |
| Wrong or missing bearer token | `401 {"status":"unauthorized"}` |
| Any day except the 1st, without `?force=1` | `200 {"status":"skipped"}` — nothing runs |
| Before step (f) | `200 {"status":"not_configured","message":"GSC env vars not set — see SEO_SETUP.md","missing":[...]}` |
| After (f) but before the service account has access | `200 {"status":"gsc_error",...}` with a `hint` naming step (g) |
| Property verified in the last few days | `200 {"status":"no_data",...}` — normal, wait for data |
| Everything configured, pages performing well | `200 {"status":"no_opportunities",...}` |
| Everything configured, work to do | `200 {"status":"ok",...}` **and a new GitHub issue** |

The endpoint never returns 500 for any of these — a cron job that fails loudly
in a log nobody reads is worse than one that reports its own state.

---

## What the audit looks for

Over the last 28 days, for each service page that Search Console has data for:

| Signal | Threshold | What it usually means |
| --- | --- | --- |
| High impressions, low CTR | >100 impressions and <2% CTR | The title or meta description is not earning the click |
| Striking distance | average position 8–20 | Page one is reachable by strengthening the existing page |
| Uncovered query | query words absent from the page's own text | The page ranks for something it never actually addresses |

Pages clearing all three are skipped, so no LLM tokens are spent on pages that
are working.

Every proposal lands in a GitHub issue with current and proposed content side by
side, the metrics behind it, and a paste-ready `lib/services.ts` snippet.
**Nothing is applied automatically.** This is regulated medical advertising —
read the copy before you commit it.

## The cron schedule

`vercel.json` runs the audit at 06:00 on the 1st of each month.

**On the Vercel Hobby plan that expression is not honoured.** Hobby allows two
cron jobs per project and only guarantees a once-a-day invocation, at an
unspecified hour. Left to itself that would mean a Search Console fetch, a
dozen LLM calls and a new GitHub issue *every day*.

So the schedule is enforced in the route rather than trusted: unless it is the
1st of the month (UTC), the endpoint returns `{"status":"skipped"}` and stops
before spending anything. `AUDIT_DAY_OF_MONTH` in
`app/api/seo-audit/route.ts` holds that day — **if you change the cron
expression in `vercel.json`, change that constant to match**, or every firing
will be skipped.

The trade-off is deliberate: there is no automatic retry. If the 1st's run
fails — a deploy mid-run, a transient Search Console error — the 2nd is
skipped like any other day, and you re-run it by hand with the `?force=1` curl
from step (i). One reliable report a month beats thirty you stop reading.

## Environment variables, in one place

| Variable | Required for | Effect when unset |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Correct absolute URLs | Falls back to `VERCEL_URL`, then localhost |
| `CRON_SECRET` | Any access to `/api/seo-audit` | Endpoint returns 401 to everyone |
| `GSC_CLIENT_EMAIL` | Search Console access | Endpoint returns `not_configured` |
| `GSC_PRIVATE_KEY` | Search Console access | Endpoint returns `not_configured` |
| `GSC_SITE_URL` | Search Console access | Endpoint returns `not_configured` |
| `ANTHROPIC_API_KEY` | Proposed copy | Report has metrics, no proposals |
| `GITHUB_TOKEN` | Filing the issue | Report returned in the HTTP response only |
| `GITHUB_REPO` | Filing the issue | Report returned in the HTTP response only |

No secret is ever committed. Everything above is read from `process.env` at
request time.
