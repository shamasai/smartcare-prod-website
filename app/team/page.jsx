"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import jennyImage from "../../public/Team/jenny.jpeg";
import mySelf from "../../public/Team/my_self.jpeg";
import Dr_Amani from "../../public/Team/Dr_amani.jpeg";
import Dr_Atif from "../../public/Team/Dr_atif_new.jpeg";
import Dr_Rabiya from "../../public/Team/Dr_Rabiya.jpeg";
import Dr_Rasheeda from "../../public/Team/Dr_rasheeda.jpeg";
import Dr_Sanobar from "../../public/Team/Dr_sanobar.jpeg";
import Iqra from "../../public/Team/iqra.jpeg";
import Mr_Arif from "../../public/Team/Mr_arif.jpeg";
import Shadab from "../../public/Team/Shadab.jpeg";
import supabase from "../../SupabaseConfig";

export default function Team() {
  const [teamMemberData, setTeamMemberData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchTeamMembers = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from("team")
      .select("*")

    if (error) {
      console.error("Error fetching Members:", error);
      setIsLoading(false);
      return;
    }

    setTeamMemberData(data || []);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  // Color palette for accents
  const getRandomColor = () => {
    const colors = [
      "#e63946", // red
      "#2a9d8f", // teal
      "#8338ec", // purple
      "#fb5607", // orange
      "#ff006e", // magenta
      "#4361ee", // blue
      "#3a86ff", // light blue
      "#ef476f", // pinkish
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  // Find CEO
  const ceo = teamMemberData.find(
    (member) =>
      member.name.toLowerCase().includes("shamas") ||
      member.designation.toLowerCase().includes("ceo") ||
      member.designation.toLowerCase().includes("founder")
  );

  // All other members (excluding CEO)
  const otherMembers = teamMemberData.filter((member) => member !== ceo);

  if (isLoading) {
    return <div className="team-section">Loading team members...</div>;
  }

  return (
    <section className="team-section" aria-labelledby="teamTitle">
      <header className="header">
        <h2 className="section-title" id="teamTitle">
          Meet Our Team
        </h2>
        <p className="section-subtitle">
          Dedicated professionals committed to your health and beauty.
        </p>
      </header>

      <div className="team-grid">
        {/* CEO – Featured card – no random color */}
        <article
          className="team-card team-card--ceo accent-blue"
          aria-label="CEO and Founder"
        >
          <div className="avatar">
            <Image
              src={ceo?.img || mySelf || "https://i.pravatar.cc/300?img=12"}
              alt={`Portrait of ${ceo?.name || "Shamas Khan"}`}
              width={100}
              height={100}
              style={{ objectFit: "cover" }}
            />
          </div>
          <h3 className="member-name">{ceo?.name || "Shamas Khan"}</h3>
          <p className="member-role">{ceo?.designation || "CEO & Founder"}</p>
          <p className="member-desc">
            {ceo?.short_desc ||
              "Leads the clinic with a patient-first vision, combining trusted medical care with modern aesthetics."}
          </p>
        </article>

        {/* All other team members – designation color matches border color */}
        {otherMembers.map((member) => {
          const accentColor = getRandomColor();

          return (
            <article
              key={member.id}
              className="team-card accent-black"
              style={{
                borderBottom: `4px solid ${accentColor}`,
              }}
            >
              <div className="avatar">
                <Image
                  src={member.img || "https://i.pravatar.cc/300?img=12"}
                  alt={`Portrait of ${member.name}`}
                  width={100}
                  height={100}
                  style={{ objectFit: "cover" }}
                />
              </div>
              <h3 className="member-name">{member.name}</h3>
              <p className="member-role" style={{ color: accentColor }}>
                {member.designation}
              </p>
              <p className="member-desc">{member.short_desc}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}