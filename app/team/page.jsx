"use client";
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
export default function Team() {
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
        {/* <!-- CEO (Featured) --> */}
        <article
          className="team-card team-card--ceo accent-blue"
          aria-label="CEO and Founder"
        >
          <div className="avatar">
            <Image
              src={mySelf || "https://i.pravatar.cc/300?img=12"}
              alt="Portrait of Shamas Khan"
              width={100}
              height={100}
            />
          </div>
          <h3 className="member-name">Shamas Khan</h3>
          <p className="member-role">CEO &amp; Founder</p>
          <p className="member-desc">
            Leads the clinic with a patient-first vision, combining trusted
            medical care with modern aesthetics.
          </p>
        </article>

        {/* <!-- Team cards --> */}
        <article className="team-card accent-black">
          <div className="avatar">
            {/* <img
              src="https://i.pravatar.cc/300?img=11"
              alt="Portrait of Arif Majeed"
            /> */}
            <Image
              src={Mr_Arif || "https://i.pravatar.cc/300?img=12"}
              alt="Portrait of Arif Majeed"
              width={100}
              height={100}
            />
          </div>
          <h3 className="member-name">Arif Majeed</h3>
          <p className="member-role">General Manager</p>
          <p className="member-desc">
            Oversees day-to-day operations to ensure a smooth, high-quality
            patient experience.
          </p>
        </article>

        <article className="team-card accent-red">
          <div className="avatar">
            {/* <img
              src="https://i.pravatar.cc/300?img=5"
              alt="Portrait of Dr Rabiya Zafar"
            /> */}
            <Image
              src={Dr_Rabiya || "https://i.pravatar.cc/300?img=12"}
              alt="Portrait of Dr Rabiya Zafar"
              width={100}
              height={100}
            />
          </div>
          <h3 className="member-name">Dr Rabiya Zafar</h3>
          <p className="member-role">Medical Director &amp; Dentist</p>
          <p className="member-desc">
            Leads clinical standards and provides comprehensive dental care
            focused on oral health.
          </p>
        </article>

        <article className="team-card accent-red">
          <div className="avatar">
            {/* <img
              src="https://i.pravatar.cc/300?img=13"
              alt="Portrait of Dr Atif Ahmed"
            /> */}
            <Image
              src={Dr_Atif || "https://i.pravatar.cc/300?img=12"}
              alt="Portrait of Dr Atif Ahmed"
              width={100}
              height={100}
            />
          </div>
          <h3 className="member-name">Dr Atif Ahmad</h3>
          <p className="member-role">Digital Director</p>
          <p className="member-desc">
            {/* Provides primary medical care with a compassionate, patient-centered
            approach. */}
            Leads the clinic’s digital strategy by use of AI/ML to enhance
            patient care.
          </p>
        </article>

        <article className="team-card accent-red">
          <div className="avatar">
            {/* <img
              src="https://i.pravatar.cc/300?img=49"
              alt="Portrait of Dr Rasheeda Bhavnagarwala"
            /> */}
            <Image
              src={Dr_Rasheeda || "https://i.pravatar.cc/300?img=12"}
              alt="Portrait of Dr Rasheeda Bhavnagarwala"
              width={100}
              height={100}
            />
          </div>
          <h3 className="member-name">Dr Rasheeda Bhavnagarwala</h3>
          <p className="member-role">Specialist Obs &amp; Gynae</p>
          <p className="member-desc">
            Specializes in women’s health, offering expert care with comfort and
            discretion.
          </p>
        </article>

        <article className="team-card accent-red">
          <div className="avatar">
            {/* <img
              src="https://i.pravatar.cc/300?img=32"
              alt="Portrait of Dr Sanobar Khan"
            /> */}
            <Image
              src={Dr_Sanobar || "https://i.pravatar.cc/300?img=12"}
              alt="Portrait of Dr Sanobar Khan"
              width={100}
              height={100}
            />
          </div>
          <h3 className="member-name">Dr Sanobar Khan</h3>
          <p className="member-role">GP Aesthetics</p>
          <p className="member-desc">
            Combines medical expertise with aesthetic treatments to enhance
            natural results.
          </p>
        </article>

        {/* <article className="team-card accent-red">
          <div className="avatar">
            <img
              src="https://i.pravatar.cc/300?img=24"
              alt="Portrait of Rhea Espiritu"
            />
          </div>
          <h3 className="member-name">Rhea Espiritu</h3>
          <p className="member-role">Laser &amp; Beauty Therapist</p>
          <p className="member-desc">
            Delivers advanced laser therapies and beauty treatments tailored to
            your skin goals.
          </p>
        </article> */}

        <article className="team-card accent-black">
          <div className="avatar">
            {/* <img
              src="https://i.pravatar.cc/300?img=3"
              alt="Portrait of Jenny"
            /> */}
            <Image
              src={Shadab || "https://i.pravatar.cc/300?img=12"}
              alt="Portrait of Shadab"
              width={100}
              height={100}
            />
          </div>
          <h3 className="member-name">Shadab</h3>
          <p className="member-role">Operations Manager</p>
          <p className="member-desc">
            Welcomes patients and helps manage appointments so your visit starts
            stress-free.
          </p>
        </article>

        <article className="team-card accent-black">
          <div className="avatar">
            <img
              src="https://i.pravatar.cc/300?img=7"
              alt="Portrait of Jenny"
            />
          </div>
          <h3 className="member-name">Umar</h3>
          <p className="member-role">Finance Manager</p>
          <p className="member-desc">
            Welcomes patients and helps manage appointments so your visit starts
            stress-free.
          </p>
        </article>

        <article className="team-card accent-blue">
          <div className="avatar">
            <Image
              src={jennyImage || "https://i.pravatar.cc/300?img=9"}
              alt="Portrait of Jenny"
              width={100}
              height={100}
            />
          </div>
          <h3 className="member-name">Jenny</h3>
          <p className="member-role">Front Desk</p>
          <p className="member-desc">
            Welcomes patients and helps manage appointments so your visit starts
            stress-free.
          </p>
        </article>

        <article className="team-card accent-blue">
          <div className="avatar">
            {/* <img
              src="https://i.pravatar.cc/300?img=20"
              alt="Portrait of Iqra"
            /> */}
            <Image
              src={Iqra || "https://i.pravatar.cc/300?img=12"}
              alt="Portrait of Iqra"
              width={100}
              height={100}
            />
          </div>
          <h3 className="member-name">Iqra</h3>
          <p className="member-role">Front Desk</p>
          <p className="member-desc">
            Assists with enquiries and scheduling, keeping your experience
            smooth and efficient.
          </p>
        </article>

          <article className="team-card accent-blue">
          <div className="avatar">
            {/* <img
              src="https://i.pravatar.cc/300?img=20"
              alt="Portrait of Iqra"
            /> */}
            <Image
              src={Dr_Amani || "https://i.pravatar.cc/300?img=12"}
              alt="Portrait of Dr Ammani"
              width={100}
              height={100}
            />
          </div>
          <h3 className="member-name">Dr Ammani</h3>
          {/* <p className="member-role">Front Desk</p>
          <p className="member-desc">
            Assists with enquiries and scheduling, keeping your experience
            smooth and efficient.
          </p> */}
        </article>
      </div>
    </section>
  );
}
