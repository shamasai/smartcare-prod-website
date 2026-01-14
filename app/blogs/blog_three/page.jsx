import Image from "next/image";
import BlogOne from "../../../public/blog_three.jpg";

export default function BlogDetail() {
  return (
    <div className="mx-[7vw] mt-[50px]">
      <h2 className="text-[44px] font-[600]">
        Is It a Cold, the Flu, or Allergies?
      </h2>
      {/* <p className="text-[16px] font-[400] leading-[130%] text-[#5D6161] mt-[16px]">
        April 23, 2025
      </p> */}
      <div className="relative h-[400px] md:h-[600px] mt-[24px] w-full rounded-[12px] overflow-hidden">
        <Image src={BlogOne} alt="" fill className="object-contain" />
      </div>

      <div className="my-[60px] md:my-[150px]">
        <p className="text-[24px] leading-[44px]">
          {/* Target Keywords: GP doctor Deira, flu treatment Dubai, Smart Care
          Polyclinic appointments. <br /> <br />
          Meta Title: Is It a Cold, the Flu, or Allergies? A Guide by Smart Care
          Polyclinic <br /> <br />
          Meta Description: Woke up sick? Use our symptom guide to tell the
          difference. If you need help, our GP doctors at{" "}
          <b> Smart Care Polyclinic </b>
          Deira are ready to see you. <br /> <br /> */}
          You woke up with a scratchy throat and a stuffed nose. Is it just
          ragweed? Or are you about to be bedridden for a week with the flu?{" "}
          <br /> <br />
          Since the symptoms overlap, it’s hard to self-diagnose. Here is a
          quick cheat sheet from our General Practitioners at{" "}
          <b> Smart Care Polyclinic </b> to help you decide if you need allergy
          meds or a quick doctor’s visit. <br /> <br />
          <b> 1. The "Onset" Test (How fast did it hit?)</b> <br />•{" "}
          <b>Allergies:</b> Hit instantly after exposure. <br />• <b>Cold:</b>{" "}
          Creeps up on you over 1–2 days. <br />• <b>Flu:</b> Hits you like a
          truck (fine at breakfast, terrible by lunch). <br />
          <br /> <br />
          <b> When Should You Visit Smart Care Polyclinic?</b> <br />
          If you have a persistent cough, shortness of breath, or a fever that
          lasts longer than 48 hours, it's time to see a doctor. Do not
          self-medicate with antibiotics—they won't fix a virus. <br /> <br />
          A quick visit to our clinic in Deira ensures you get the right
          diagnosis and the right care plan, which might include prescription
          anti-virals or effective allergy management. <br /> <br />
          <b>
            Feeling unwell? Avoid the wait. See one of our experienced GP
            doctors at Smart Care Polyclinic today.
          </b>
        </p>
      </div>
    </div>
  );
}
