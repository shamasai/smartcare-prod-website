/**
 * Server-side access to the Unite EMR gateway.
 *
 * The browser flow keeps its token in localStorage (see lib/unite-token.js);
 * server components cannot use that, so this mints its own short-lived token
 * from the same Supabase function and caches the doctor list with the route's
 * revalidate window. Read-only lookups only — appointments are still created
 * from the client, unchanged.
 */

const UNITE_URL =
  process.env.NEXT_PUBLIC_UNITE_URL || "https://ucexternalapiprod.uniteuae.care";

const TOKEN_ENDPOINT =
  process.env.NEXT_PUBLIC_UNITE_TOKEN_URL ||
  "https://itelvvaretjpaveepvxd.supabase.co/functions/v1/unite-token";

// Public anon key, same one the browser uses.
const FUNCTIONS_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_FUNCTIONS_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0ZWx2dmFyZXRqcGF2ZWVwdnhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzMTIxNTQsImV4cCI6MjA4Njg4ODE1NH0.xkxnatXJr6OhH1HeR1tOeXxlLPRu_-GJIq_bRtenVro";

const TIMEOUT_MS = 8000;

async function getGatewayToken(revalidate) {
  const response = await fetch(TOKEN_ENDPOINT, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${FUNCTIONS_KEY}`,
      "Content-Type": "application/json",
    },
    // The token outlives the page cache window, so it can be cached alongside it.
    next: { revalidate },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) throw new Error(`Token endpoint returned ${response.status}`);

  const data = await response.json();
  if (!data?.access_token) throw new Error("Token response had no access_token");
  return data.access_token;
}

/**
 * The clinic's bookable doctors, straight from Unite.
 *
 * @returns {Promise<Array<{doctor_id: string, name: string, clinics?: string[]}>>}
 *   Empty when the gateway is unreachable — callers render their own empty state.
 */
export async function getUniteDoctors({ revalidate = 3600 } = {}) {
  try {
    const token = await getGatewayToken(revalidate);

    const response = await fetch(`${UNITE_URL}/gateway/getdoctors`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (!response.ok) {
      console.warn(`Unite getdoctors returned ${response.status}`);
      return [];
    }

    const result = await response.json();
    return Array.isArray(result?.Data) ? result.Data : [];
  } catch (error) {
    console.warn(`Unite gateway unavailable: ${error?.message || error}`);
    return [];
  }
}
