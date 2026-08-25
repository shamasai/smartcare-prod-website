/**
 * Unite EMR gateway token.
 *
 * Every Unite call in Network/ reads `localStorage.access_token`, but the token
 * was only ever fetched by the homepage — so landing straight on
 * /appointments/book (from an ad, a shared link or an internal CTA) left the
 * doctor list and the slot lookup unauthenticated. Both callers now go through
 * this helper.
 *
 * The token is short-lived, so it is fetched once per page load rather than
 * reused from storage; concurrent callers share the same in-flight request.
 */

const TOKEN_ENDPOINT =
  process.env.NEXT_PUBLIC_UNITE_TOKEN_URL ||
  "https://itelvvaretjpaveepvxd.supabase.co/functions/v1/unite-token";

// The Supabase anon key is a public credential; the env var is the way to point
// a different project at this function.
const FUNCTIONS_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_FUNCTIONS_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0ZWx2dmFyZXRqcGF2ZWVwdnhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzMTIxNTQsImV4cCI6MjA4Njg4ODE1NH0.xkxnatXJr6OhH1HeR1tOeXxlLPRu_-GJIq_bRtenVro";

let inFlight = null;

/**
 * Fetch a gateway token and put it where the Network/ helpers look for it.
 * Resolves to the token, or null if the request failed — callers should treat
 * null as "Unite is unreachable" and show their own error state.
 */
export async function ensureUniteToken() {
  if (typeof window === "undefined") return null;
  if (inFlight) return inFlight;

  inFlight = (async () => {
    try {
      const response = await fetch(TOKEN_ENDPOINT, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${FUNCTIONS_KEY}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) throw new Error(`Token fetch failed (${response.status})`);

      const data = await response.json();
      if (!data?.access_token) throw new Error("Token response had no access_token");

      localStorage.setItem("access_token", data.access_token);
      return data.access_token;
    } catch (error) {
      console.error("Unite token error:", error);
      // Let the next caller retry rather than caching the failure.
      inFlight = null;
      return null;
    }
  })();

  return inFlight;
}
