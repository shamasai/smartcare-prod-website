import Image from "next/image";

import { SITE_URL, SITE_NAME, OG_IMAGE } from "@/lib/site";

export const metadata = {
  title: "Terms & Conditions",
  description:
    "The terms governing use of the Smart Care Polyclinic website, online booking and clinic services in Dubai.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: `Terms & Conditions | ${SITE_NAME}`,
    description:
      "The terms governing use of the Smart Care Polyclinic website, online booking and clinic services in Dubai.",
    url: `${SITE_URL}/terms`,
    type: "website",
    images: OG_IMAGE,
  },
};

export default function Privacy() {
  return (
    <div className="mx-[7vw] mt-[50px]">
      <div className="my-[60px]">
        <h1 className="text-[34px]">TERMS AND CONDITIONS</h1> <br />
        <p className="text-[24px] leading-[44px]">
          <b>1. Introduction and Acceptance</b> <br /> <br />
          These Terms and Conditions (“Terms”) govern your access to and use of
          the website, mobile application, and clinical services provided by
          Smart Care Poly Clinic L.L.C (“we,” “our,” or “the Clinic”), a
          polyclinic licensed and regulated by the Dubai Health Authority (DHA)
          in the Emirate of Dubai, United Arab Emirates. <br />
          By accessing our website, downloading or using our mobile application,
          or receiving healthcare services at our clinic, you acknowledge that
          you have read, understood, and agree to be bound by these Terms. If
          you do not agree with any part of these Terms, you must discontinue
          use of our digital platforms and services immediately. <br />
          These Terms should be read in conjunction with our Privacy Policy,
          which explains how we handle your personal data and patient health
          information. <br /> <br />
          <b> 2. Definitions</b> <br /> <br />
          <b> “Clinic” </b> refers to Smart Care Poly Clinic L.L.C, including
          its physical premises, healthcare professionals, staff, website, and
          mobile application. <br />
          <b> “Services” </b> refers to all medical, clinical, diagnostic,
          preventive, and wellness services provided by the Clinic, whether in
          person or through telemedicine, as well as all features and
          functionalities available through the website and mobile application.{" "}
          <br />
          <b> “User” or “You” </b> refers to any individual who accesses the
          website, mobile application, or receives services from the Clinic,
          including patients, guardians, and visitors. <br />
          <b> “Content” </b> refers to all text, images, graphics, logos, audio,
          video, data, software, and other materials published on the website or
          mobile application. <br />
          <b> “DHA” </b> refers to the Dubai Health Authority, the regulatory
          authority overseeing healthcare facilities and professionals in the
          Emirate of Dubai. <br /> <br />
          <b> 3. Eligibility and Registration </b> <br /> <br />
          <b> 3.1 Age Requirements </b> <br /> <br />
          Our digital platforms are intended for use by individuals who are at
          least eighteen (18) years of age. If you are under the age of eighteen
          (18), you may only use our services with the involvement and consent
          of a parent or legal guardian. We reserve the right to request
          verification of age at any time. <br /> <br />
          <b> 3.2 Account Registration</b> <br /> <br />
          Certain features of our website and mobile application may require you
          to create a user account. By creating an account, you agree to provide
          accurate, current, and complete information during the registration
          process, maintain and update your information to keep it accurate and
          current, maintain the confidentiality of your login credentials and
          notify us immediately of any unauthorised access, and accept
          responsibility for all activities that occur under your account.{" "}
          <br />
          We reserve the right to suspend or terminate your account if we
          reasonably believe the information provided is inaccurate, or if you
          breach any provision of these Terms. <br /> <br />
          <b> 4. Healthcare Services </b> <br /> <br />
          <b> 4.1 Nature of Services </b> <br /> <br />
          The Clinic provides healthcare services through qualified and
          DHA-licensed medical professionals. All clinical services are
          delivered in accordance with DHA regulations, applicable clinical
          guidelines, and professional standards of care. <br /> <br />
          <b> 4.2 Medical Disclaimer </b> <br /> <br />
          <b className="text-red-600"> Important:</b> The information provided
          on our website and mobile application is for general informational
          purposes only and does not constitute medical advice, diagnosis, or
          treatment. It is not a substitute for professional medical advice from
          a qualified healthcare practitioner. Always seek the advice of a
          licensed physician or other qualified health provider with any
          questions regarding a medical condition. Never disregard professional
          medical advice or delay seeking it because of information obtained
          through our digital platforms. <br /> <br />
          <b> 4.3 Appointment Booking </b> <br /> <br />
          You may book appointments through our website, mobile application,
          telephone, or in person. By booking an appointment, you agree to
          provide accurate personal and medical information, arrive on time for
          scheduled appointments, provide at least twenty-four (24) hours’
          notice for cancellations or rescheduling (unless in cases of
          emergency), and acknowledge that the Clinic reserves the right to
          charge a cancellation fee for late cancellations or no-shows as
          communicated at the time of booking. <br /> <br />
          <b> 4.4 Emergency Services </b> <br /> <br />
          The Clinic provides polyclinic-level care and is not an emergency
          room. In the event of a medical emergency, immediately contact Dubai’s
          emergency services by dialling 998 (Ambulance) or 999 (Police/General
          Emergency), or proceed to the nearest hospital emergency department.{" "}
          <br /> <br />
          <b> 4.5 Telemedicine Services </b> <br /> <br />
          Where offered, telemedicine consultations are subject to the same
          professional standards as in-person consultations and comply with DHA
          telemedicine regulations. Telemedicine services have inherent
          limitations, and certain conditions may require an in-person
          examination. The treating physician retains sole discretion to
          determine whether telemedicine is appropriate for your clinical
          situation. <br /> <br />
          <b> 5. Patient Rights and Responsibilities </b> <br /> <br />
          <b> 5.1 Patient Rights </b> <br /> <br />
          In accordance with DHA Patient’s Charter of Rights and
          Responsibilities, you have the right to: <br />• Receive respectful
          and dignified healthcare without discrimination <br />
          • Be informed about your health condition, diagnosis, and treatment
          options in a language you understand <br />
          • Give or withhold informed consent for any medical treatment or
          procedure <br />
          • Access your medical records and obtain copies in accordance with
          applicable regulations <br />
          • Privacy and confidentiality of your health information <br />
          • Seek a second medical opinion <br />
          • File complaints and grievances with the Clinic or the DHA <br />
          • Refuse treatment, understanding the medical consequences of such
          refusal <br /> <br />
          <b> 5.2 Patient Responsibilities </b> <br /> <br />
          You are responsible for: <br />
          • Providing accurate and complete information about your medical
          history, current health condition, medications, and allergies <br />
          • Following the treatment plans and medical advice provided by your
          healthcare provider <br />
          • Keeping scheduled appointments or providing timely notice of
          cancellation <br />
          • Treating healthcare staff and other patients with respect and
          courtesy <br />
          • Settling all financial obligations for services rendered in a timely
          manner <br />
          • Informing us of any changes to your personal, contact, or insurance
          information <br />
          • Complying with the Clinic’s policies, procedures, and safety
          guidelines <br /> <br />
          <b> 6. Fees, Payment, and Insurance</b> <br /> <br />
          <b> 6.1 Service Fees </b> <br /> <br />
          Our fees for healthcare services are determined in accordance with
          DHA-approved fee schedules and are subject to change. A schedule of
          fees is available upon request. Fees may vary based on the type of
          service, specialist consulted, and complexity of care. <br /> <br />
          <b> 6.2 Payment</b> <br /> <br />
          Payment is due at the time of service unless alternative arrangements
          have been agreed in advance. We accept cash, credit and debit cards,
          and other payment methods as displayed at our clinic. All payments are
          processed securely in accordance with applicable payment card industry
          standards. <br /> <br />
          <b> 6.3 Health Insurance </b> <br /> <br />
          If you are covered under a health insurance policy accepted by our
          Clinic, we will process claims on your behalf. You are responsible for
          verifying your coverage and benefits prior to receiving services,
          paying any applicable co-payments, deductibles, or coinsurance amounts
          at the time of service, and settling any balances resulting from
          denied or partially covered claims. Insurance coverage does not
          guarantee payment. You remain ultimately responsible for all charges
          incurred. <br /> <br />
          <b> 7. Intellectual Property</b> <br /> <br />
          <b> 7.1 Ownership</b> <br /> <br />
          All Content on our website and mobile application, including but not
          limited to text, graphics, logos, images, audio, video, software, and
          compilations, is the property of Smart Care Poly Clinic L.L.C or its
          licensors and is protected by UAE intellectual property laws and
          international copyright conventions. <br /> <br />
          <b> 7.2 Permitted Use </b> <br /> <br />
          You are granted a limited, non-exclusive, non-transferable, revocable
          licence to access and use our digital platforms for personal,
          non-commercial purposes. You may not reproduce, distribute, modify,
          create derivative works from, publicly display, or otherwise exploit
          any Content without our prior written consent. <br /> <br />
          <b> 7.3 Trademarks </b> <br /> <br />
          The Smart Care Poly Clinic name, logo, and all related marks are
          trademarks of Smart Care Poly Clinic L.L.C. You may not use these
          marks without our prior written permission. <br /> <br />
          <b> 8. Prohibited Conduct </b> <br /> <br />
          When using our website, mobile application, or visiting our clinic,
          you agree not to: <br />
          1. Use the platforms for any unlawful, fraudulent, or malicious
          purpose <br />
          2. Attempt to gain unauthorised access to any systems, networks, or
          data <br />
          3. Upload or transmit viruses, malware, or other harmful code <br />
          4. Impersonate any person or entity, or misrepresent your affiliation{" "}
          <br />
          5. Interfere with or disrupt the operation of the website or mobile
          application <br />
          6. Collect or harvest personal data of other users without
          authorisation <br />
          7. Use automated tools, bots, or scrapers to access or extract data{" "}
          <br />
          8. Reproduce, distribute, or commercially exploit any Content <br />
          9. Engage in any conduct that could damage the reputation of the
          Clinic <br />
          10. Violate any applicable UAE federal or Dubai emirate-level law{" "}
          <br /> <br />
          <b> 9. Limitation of Liability</b> <br /> <br />
          <b> 9.1 Website and Application</b> <br /> <br />
          To the fullest extent permitted by UAE law, the Clinic, its directors,
          officers, employees, and agents shall not be liable for any indirect,
          incidental, special, consequential, or punitive damages arising out of
          or in connection with your use of or inability to use our website or
          mobile application. <br />
          We do not guarantee that the website or mobile application will be
          uninterrupted, error-free, or free of viruses or other harmful
          components. The digital platforms are provided on an “as is” and “as
          available” basis. <br /> <br />
          <b> 9.2 Healthcare Services </b> <br /> <br />
          Nothing in these Terms is intended to limit or exclude liability for
          death or personal injury caused by negligence, fraud or fraudulent
          misrepresentation, or any other liability that cannot be excluded
          under UAE law. Healthcare services are provided in accordance with
          applicable standards of care and DHA regulations. <br /> <br />
          <b> 10. Indemnification</b> <br /> <br />
          You agree to indemnify, defend, and hold harmless Smart Care Poly
          Clinic L.L.C, its directors, officers, employees, agents, and
          affiliates from and against any claims, liabilities, damages, losses,
          costs, and expenses (including reasonable legal fees) arising out of
          or in connection with your breach of these Terms, your misuse of our
          digital platforms, any violation of applicable laws or regulations, or
          any infringement of third-party rights. <br /> <br />
          <b> 11. Disclaimers</b> <br /> <br />
          <b> 11.1 Information Accuracy </b> <br /> <br />
          While we endeavour to ensure that the information on our website and
          mobile application is accurate and up to date, we make no warranties
          or representations regarding the completeness, accuracy, reliability,
          or suitability of such information. Medical information provided on
          our platforms is for general educational purposes and should not be
          relied upon as a substitute for professional medical advice. <br />{" "}
          <br />
          <b> 11.2 Third-Party Content</b> <br /> <br />
          Our digital platforms may contain links to or content from third-party
          websites, applications, or services. We do not endorse or assume
          responsibility for the content, privacy practices, or policies of any
          third party. Your interaction with third-party services is at your own
          risk. <br /> <br />
          <b> 12. Governing Law and Dispute Resolution</b> <br /> <br />
          <b> 12.1 Governing Law</b> <br /> <br />
          These Terms are governed by and construed in accordance with the laws
          of the United Arab Emirates and the Emirate of Dubai, including but
          not limited to UAE Federal Decree-Law No. 45 of 2021 on Personal Data
          Protection, UAE Federal Law No. 2 of 2019 on ICT in Health Fields, and
          all applicable DHA regulations. <br /> <br />
          <b> 12.2 Dispute Resolution</b> <br /> <br />
          Any dispute arising out of or in connection with these Terms shall
          first be resolved through good-faith negotiation between the parties.
          If the dispute cannot be resolved amicably within thirty (30) days, it
          shall be submitted to the exclusive jurisdiction of the competent
          courts of the Emirate of Dubai, UAE. <br /> <br />
          <b> 13. Termination</b> <br /> <br />
          We reserve the right to suspend or terminate your access to our
          website and mobile application at any time, with or without notice,
          for any reason, including if we reasonably believe you have violated
          these Terms or any applicable law. Upon termination, your right to use
          the platforms ceases immediately. Provisions of these Terms that by
          their nature should survive termination shall continue in full force
          and effect, including intellectual property, limitation of liability,
          indemnification, and governing law. <br />
          Termination of access to digital platforms does not affect your right
          to receive healthcare services at our clinic, subject to our clinical
          policies and DHA regulations. <br /> <br />
          <b> 14. Force Majeure</b> <br /> <br />
          The Clinic shall not be liable for any failure or delay in performing
          its obligations under these Terms where such failure or delay results
          from circumstances beyond our reasonable control, including but not
          limited to natural disasters, epidemics, pandemics, government orders,
          war, terrorism, civil disturbances, power outages, telecommunications
          failures, or cyberattacks. <br /> <br />
          <b> 15. Severability</b> <br /> <br />
          If any provision of these Terms is found to be invalid, illegal, or
          unenforceable by a court of competent jurisdiction, such provision
          shall be severed from these Terms, and the remaining provisions shall
          continue in full force and effect. <br /> <br />
          <b> 16. Waiver</b> <br /> <br />
          No failure or delay by the Clinic in exercising any right or remedy
          under these Terms shall operate as a waiver thereof. A waiver of any
          right or remedy on one occasion shall not be construed as a waiver of
          any right or remedy on any subsequent occasion. <br /> <br />
          <b> 17. Entire Agreement </b> <br /> <br />
          These Terms, together with our Privacy Policy and any other policies
          referenced herein, constitute the entire agreement between you and
          Smart Care Poly Clinic L.L.C regarding your use of our digital
          platforms and services, and supersede any prior agreements or
          understandings. <br /> <br />
          <b> 18. Amendments</b> <br /> <br />
          We reserve the right to amend these Terms at any time. Material
          changes will be communicated through our website, mobile application,
          or by other appropriate means. The “Effective Date” at the top of this
          document reflects the date of the most recent revision. Your continued
          use of our services after any changes constitutes your acceptance of
          the revised Terms. <br /> <br />
          <b> 19. Accessibility</b> <br /> <br />
          We are committed to making our website and mobile application
          accessible to all users, including individuals with disabilities. If
          you experience any accessibility issues or require assistance, please
          contact us using the details provided below. <br /> <br />
          <b> 20. Complaints and Grievances</b> <br /> <br />
          If you have any complaints regarding our services, you may submit them
          through the following channels: <br />
          • In person at the Clinic reception <br />
          • By email to [Insert Complaints Email] <br />
          • By telephone at [Insert Phone Number] <br />
          • Through the DHA complaint portal at www.dha.gov.ae <br />
          We are committed to addressing all complaints promptly and fairly in
          accordance with DHA patient complaint handling guidelines. <br />{" "}
          <br />
          <b> 21. Contact Information</b> <br />
        </p>
        <table className="w-full border-collapse my-8 text-left text-[20px]">
          <tbody>
            <tr className="border-b border-gray-300">
              <th className="py-3 pr-6 font-bold w-1/3">Clinic Name</th>
              <td className="py-3">Smart Care Poly Clinic L.L.C</td>
            </tr>

            <tr className="border-b border-gray-300">
              <th className="py-3 pr-6 font-bold">Address</th>
              <td className="py-3">
                29 Doha Centre, Al Maktoum Rd, Deira, Dubai, United Arab
                Emirates
              </td>
            </tr>
            <tr className="border-b border-gray-300">
              <th className="py-3 pr-6 font-bold">Phone</th>
              <td className="py-3">
                +971 (0) 4379 3562{" "}
                <span className="line-through">+971 (0) 4379 3562</span>
              </td>
            </tr>
            <tr className="border-b border-gray-300">
              <th className="py-3 pr-6 font-bold">Email</th>
              <td className="py-3">smart@smcare.ae</td>
            </tr>

            <tr className="border-b border-gray-300">
              <th className="py-3 pr-6 font-bold">Website</th>
              <td className="py-3">www.smartcareclinic.ae</td>
            </tr>

            <tr className="border-b border-gray-300">
              <th className="py-3 pr-6 font-bold w-1/3">DHA License No.</th>
              <td className="py-3"></td>
            </tr>
          </tbody>
        </table>
        <p className="text-[24px] leading-[44px] italic">
          By using our website, mobile application, or receiving services from
          Smart Care Poly Clinic L.L.C, you confirm that you have read,
          understood, and agree to be bound by these Terms and Conditions and
          our Privacy Policy
        </p>
      </div>
    </div>
  );
}
