import Image from "next/image";

import { SITE_URL, SITE_NAME, OG_IMAGE } from "@/lib/site";

export const metadata = {
  title: "Refund Policy",
  description:
    "Smart Care Polyclinic's refund and cancellation policy for appointments, health packages and treatments in Dubai.",
  alternates: { canonical: "/refund" },
  openGraph: {
    title: `Refund Policy | ${SITE_NAME}`,
    description:
      "Smart Care Polyclinic's refund and cancellation policy for appointments, health packages and treatments in Dubai.",
    url: `${SITE_URL}/refund`,
    type: "website",
    images: OG_IMAGE,
  },
};

export default function Refund() {
  return (
    <div className="mx-[7vw] mt-[50px]">
      <div className="my-[60px]">
        <p className="text-[24px] leading-[44px]">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Cancellation &amp; Refund Policy
          </h1>
          <br />
          At <b>Smart Care Poly Clinic</b> , we are committed to delivering
          exceptional care and transparency in all aspects of our service. This
          policy explains our payment, cancellation, and adjustment terms, in
          compliance with <b>Dubai Health Authority (DHA)</b> and{" "}
          <b> UAE consumer protection laws</b> <br /> <br />
          <b> 1. Appointment Bookings & Payments</b> <br /> <br />
          • Advance payment or deposit may be required to confirm appointments
          for consultations, packages and treatments. <br />• Deposits are{" "}
          <b>non-refundable</b> and secure your booking slot. <br />
          • Full payment for packages must be made before the first treatment
          session. <br /> <br />
          <b>2. Cancellations & Rescheduling</b> <br /> <br />• Please provide{" "}
          <b> a minimum of 24 hours’ notice </b> for cancellations or
          rescheduling. <br />• Appointments cancelled less than 24 hours in
          advance, or <b> no-shows </b>, will be considered as used and{" "}
          <b> deducted from the package</b>. <br /> <br />
          <b>3. No Refund Policy</b> <br /> <br />• All payments for{" "}
          <b> consultations, treatments, packages, or offers </b> are
          <b> non-refundable</b> once purchased. <br />• Refunds are not
          provided for <b> unused sessions or partially completed packages</b>.{" "}
          <br />• This applies to payments made via{" "}
          <b> cash, card, online gateways, Tabby, Tamara </b>, or any other
          payment method. <br /> <br />
          <b>4. Transfer or Adjustment Option</b> <br /> <br />• Remaining
          sessions in a package or unused balance can be{" "}
          <b> adjusted toward another treatment </b> of equal or higher value
          for same patient. <br />• Transfers or adjustments must be used within{" "}
          <b> 12 months</b> of purchase and are allowed <b>once per package</b>
          . <br /> <br />
          <b>5. Clinic-Initiated Changes</b> <br /> <br />
          If for unforeseen events due to medical or operational reasons: <br />
          • You may <b> reschedule</b> at a convenient time, or <br />• Receive{" "}
          <b> clinic credit</b> for the value of the session, valid for{" "}
          <b>12 months</b> toward any treatment. <br /> <br />
          <b>6. Refunds via Tabby, Tamara, or Other Wallets</b> <br /> <br />•
          If a refund is ever approved under special circumstances, it will be
          returned to the <b> original payment method</b>. <br />• Refunds
          processed through <b> Tabby, Tamara, or other wallets </b> are subject
          to <b> their own timelines and processing rules</b>. <br />• Once
          Smart Care submits the refund request, we have{" "}
          <b>
            {" "}
            no control over the additional time these third-party providers may
            take
          </b>
          . <br />• <b>Transaction fees </b>(if any) are non-refundable. <br />{" "}
          <br />
          <b>7. Medical or Exceptional Circumstances</b> <br /> <br />• In rare
          cases such as <b> medical contraindication </b>(verified by a
          DHA-licensed doctor), the clinic may review and offer a{" "}
          <b> credit note, transfer, or partial refund</b>. <br />
          • Each case is reviewed individually at the discretion of management
          and in line with DHA standards. <br /> <br />
          <b>8. Package Validity</b> <br /> <br />• All prepaid treatment
          packages are valid for <b> 12 months</b> from the date of purchase. •
          Expired sessions will not be extended, refunded, or reactivated.
        </p>
      </div>
    </div>
  );
}
