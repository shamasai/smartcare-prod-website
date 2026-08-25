/**
 * The public doctor directory.
 *
 * Three sources, each authoritative for a different thing:
 *
 *   Unite EMR        who can actually be booked, and the doctor_id the booking
 *                    form needs. The list starts here — a doctor who leaves the
 *                    EMR disappears from the site without a code change.
 *   Supabase `team`  the portrait, the job title and the bio the clinic edits.
 *   doctors-catalogue  the consultation fee and department grouping, which
 *                    neither system stores.
 *
 * The three spell names differently ("Sanober"/"Sanobar", "Mehak"/"Mahek"), so
 * they are joined with the tolerant matcher in doctors-catalogue rather than on
 * exact strings.
 */

import { getUniteDoctors } from "./unite-server";
import { getSupabaseServer } from "./supabase-server";
import {
  findDoctorProfile,
  matchByName,
  nameTokens,
} from "./doctors-catalogue";

/** "Dr. Mehak Muhammad Hanif  Muhammad Hanif" → "Dr. Mehak Muhammad Hanif" */
function cleanEmrName(name) {
  const trimmed = String(name || "").replace(/\s+/g, " ").trim();
  const words = trimmed.split(" ");
  const seen = new Set();
  const deduped = [];

  for (const word of words) {
    const key = word.toLowerCase().replace(/[^a-z]/g, "");
    // Keep the honorific and any word we have not already used.
    if (key && seen.has(key)) continue;
    if (key) seen.add(key);
    deduped.push(word);
  }

  return deduped.join(" ");
}

async function getTeamMembers() {
  try {
    const supabase = getSupabaseServer();
    const { data, error } = await supabase
      .from("team")
      .select("id, name, designation, short_desc, img, updated_at");

    if (error) {
      console.warn(`Team table unavailable: ${error.message}`);
      return [];
    }

    // The table has duplicate rows for at least one person; keep the richest.
    const byName = new Map();
    for (const member of data || []) {
      const key = nameTokens(member.name).join(" ");
      const existing = byName.get(key);
      if (!existing || (!existing.img && member.img)) byName.set(key, member);
    }

    return [...byName.values()];
  } catch (error) {
    console.warn(`Team lookup failed: ${error?.message || error}`);
    return [];
  }
}

/**
 * @returns {Promise<Array<{
 *   id: string, name: string, designation: string, bio: string,
 *   photo: string|null, department: string|null, specialty: string|null,
 *   experience: string|null, fee: number|null, originalFee: number|null,
 * }>>}
 */
export async function getDoctorDirectory({ revalidate = 3600 } = {}) {
  const [emrDoctors, team] = await Promise.all([
    getUniteDoctors({ revalidate }),
    getTeamMembers(),
  ]);

  return emrDoctors
    .filter((doctor) => doctor?.doctor_id && doctor?.name)
    .map((doctor) => {
      const emrName = cleanEmrName(doctor.name);
      const member = matchByName(emrName, team, (m) => m.name);
      const profile = findDoctorProfile(emrName);

      return {
        id: doctor.doctor_id,
        // The catalogue holds the best-punctuated spelling; the EMR's is the
        // fallback so a new joiner still shows a sensible name.
        name: profile?.name || member?.name || emrName,
        designation: member?.designation || profile?.specialty || "",
        bio: member?.short_desc || "",
        // The repo file wins over the CMS upload: doctors-catalogue.ts is
        // version-controlled and is where replacement portraits are dropped,
        // while the Supabase `img` column still holds the older low-resolution
        // uploads. Falls back to the CMS for anyone with no local file.
        photo: profile?.photo || member?.img || null,
        department: profile?.department || null,
        specialty: profile?.specialty || member?.designation || null,
        experience: profile?.experience || null,
        fee: profile ? profile.fee : null,
        originalFee: profile?.originalFee ?? null,
      };
    });
}

/** Resolve a /doctors/<name> URL segment against the directory. */
export function findDirectoryDoctor(directory, param) {
  const decoded = decodeURIComponent(String(param || "")).replace(/-/g, " ");
  return matchByName(decoded, directory, (doctor) => doctor.name);
}
