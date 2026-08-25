import Image from "next/image";
import mySelf from "../../public/Team/my_self.jpeg";
import { getSupabaseServer } from "@/lib/supabase-server";
import { initials, nameTokens } from "@/lib/doctors-catalogue";
import { SITE_URL, SITE_NAME, NAP } from "@/lib/site";

export const revalidate = 3600; // ISR - revalidate every hour

/**
 * Server-rendered so the team's names, roles and bios are in the HTML.
 *
 * This page used to fetch from Supabase in an effect, which meant a crawler saw
 * about ninety words of chrome and nothing else — no names, no specialties, no
 * bios. The accent colours were also picked with Math.random() on every render,
 * so a member's colour changed on each visit and could not be server-rendered
 * at all; they are now derived from the member's name, which is stable.
 */

/**
 * The order the team is shown in.
 *
 * The page had no ORDER BY, so Postgres was free to return the rows in any
 * order it liked — the sequence on screen could change on its own. It is now
 * explicit: edit this list to reorder the page. Anyone not named here is
 * appended in the order the database returns them, so a new joiner still
 * appears without a code change.
 */
const TEAM_ORDER = [
  "Dr Mahek Hanif",
  "Arif Majeed",
  "Dr Rabiya Zafar",
  "Dr Sanobar Khan",
  "Dr Rasheeda Bhavnagarwala",
  "Dr Amani Elsheikh",
  "Dr Dipa Sangole",
  "Dr Shima Elamin",
  "Rhea Caroline Espiritu",
  "Dr Atif Ahmad",
  "Iqra Jamil",
  "Dr Rabia Umar",
];

/** Compare on name tokens, so "Dr Rabiya Zafar" and "Dr. Rabiya Zafar" match. */
const orderKey = (name) => nameTokens(name).join(" ");
const ORDER_INDEX = new Map(
  TEAM_ORDER.map((name, index) => [orderKey(name), index]),
);

function byDisplayOrder(a, b) {
  const ai = ORDER_INDEX.get(orderKey(a.name));
  const bi = ORDER_INDEX.get(orderKey(b.name));
  if (ai === undefined && bi === undefined) return 0;
  if (ai === undefined) return 1;
  if (bi === undefined) return -1;
  return ai - bi;
}

const ACCENTS = [
  "#e63946",
  "#2a9d8f",
  "#8338ec",
  "#fb5607",
  "#ff006e",
  "#4361ee",
  "#3a86ff",
  "#ef476f",
];

/** Same member, same colour, every render. */
function accentFor(name) {
  const seed = String(name || "")
    .split("")
    .reduce((total, char) => total + char.charCodeAt(0), 0);
  return ACCENTS[seed % ACCENTS.length];
}

async function getTeam() {
  try {
    const supabase = getSupabaseServer();
    const { data, error } = await supabase
      .from("team")
      .select("id, name, designation, short_desc, img");

    if (error) {
      console.warn(`Team lookup failed: ${error.message}`);
      return [];
    }
    return data || [];
  } catch (error) {
    console.warn(`Team lookup failed: ${error?.message || error}`);
    return [];
  }
}

export default async function Team() {
  const teamMemberData = await getTeam();

  const ceo = teamMemberData.find(
    (member) =>
      member.name?.toLowerCase().includes("shamas") ||
      member.designation?.toLowerCase().includes("ceo") ||
      member.designation?.toLowerCase().includes("founder"),
  );
  const otherMembers = teamMemberData
    .filter((member) => member !== ceo)
    .sort(byDisplayOrder);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `The team at ${SITE_NAME}`,
    itemListElement: teamMemberData.map((member, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Person",
        name: member.name,
        ...(member.designation && { jobTitle: member.designation }),
        ...(member.short_desc && { description: member.short_desc }),
        ...(member.img && { image: member.img }),
        worksFor: { "@id": `${SITE_URL}/#clinic` },
        workLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            streetAddress: NAP.streetAddress,
            addressLocality: NAP.addressLocality,
            addressRegion: NAP.addressRegion,
            addressCountry: NAP.addressCountry,
          },
        },
      },
    })),
  };

  return (
    <section className="team-section" aria-labelledby="teamTitle">
      {teamMemberData.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}

      <header className="header">
        <h1 className="section-title" id="teamTitle">
          Meet Our Team
        </h1>
        <p className="section-subtitle">
          The DHA-licensed doctors, nurses and support team behind Smart Care
          Polyclinic in Deira, Dubai.
        </p>
      </header>

      {teamMemberData.length === 0 ? (
        <p className="section-subtitle">
          Our team list is temporarily unavailable. Please call{" "}
          <a href={`tel:${NAP.telephoneE164}`}>{NAP.telephone}</a>.
        </p>
      ) : (
        <div className="team-grid">
          {/* CEO – featured card */}
          <article
            className="team-card team-card--ceo accent-blue"
            aria-label="CEO and Founder"
          >
            <div className="avatar">
              <Image
                src={ceo?.img || mySelf}
                alt={`Portrait of ${ceo?.name || "Shamas Khan"}`}
                width={100}
                height={100}
                style={{ objectFit: "cover" }}
              />
            </div>
            <h2 className="member-name">{ceo?.name || "Shamas Khan"}</h2>
            <p className="member-role">{ceo?.designation || "CEO & Founder"}</p>
            <p className="member-desc">
              {ceo?.short_desc ||
                "Leads the clinic with a patient-first vision, combining trusted medical care with modern aesthetics."}
            </p>
          </article>

          {otherMembers.map((member) => {
            const accentColor = accentFor(member.name);

            return (
              <article
                key={member.id}
                className="team-card accent-black"
                style={{ borderBottom: `4px solid ${accentColor}` }}
              >
                <div className="avatar">
                  {member.img ? (
                    <Image
                      src={member.img}
                      alt={`Portrait of ${member.name}`}
                      width={100}
                      height={100}
                      style={{ objectFit: "cover" }}
                    />
                  ) : (
                    <span className="avatar-initials" aria-hidden="true">
                      {initials(member.name)}
                    </span>
                  )}
                </div>
                <h2 className="member-name">{member.name}</h2>
                <p className="member-role" style={{ color: accentColor }}>
                  {member.designation}
                </p>
                <p className="member-desc">{member.short_desc}</p>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
