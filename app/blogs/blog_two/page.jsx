import Image from "next/image";
import BlogTwo from "../../../public/blog_two.jpg";
import { SITE_URL } from "@/lib/site";

export const metadata = {
  // absolute: the post title already names the clinic, so the root
  // template's " | Smart Care Polyclinic Dubai" would repeat it.
  title: { absolute: "Why Am I So Tired? 5 Medical Reasons | Smart Care Dubai" },
  description:
    "Sleeping 8 hours but still tired? It might be Anemia or Thyroid issues. Visit Smart Care Polyclinic in Deira for a rapid investigation blood test.",
  alternates: {
    canonical: `${SITE_URL}/blogs/blog_two`,
  },
  openGraph: {
    title: "Why Am I So Tired? 5 Medical Reasons (And Where to Get Tested in Deira)",
    description:
      "Sleeping 8 hours but still tired? It might be Anemia or Thyroid issues. Visit Smart Care Polyclinic in Deira for a rapid investigation blood test.",
    url: `${SITE_URL}/blogs/blog_two`,
    type: "article",
    images: [{ url: `${SITE_URL}/blog_two.jpg` }],
  },
};

export default function BlogDetail() {
  return (
    <div className="mx-[7vw] mt-[50px]">
      <h1 className="text-[44px] font-[600]">
        Why Am I So Tired? 5 Medical Reasons (And Where to Get Tested in Deira)
      </h1>
      <div className="relative h-[400px] md:h-[600px] mt-[24px] w-full rounded-[12px] overflow-hidden">
        <Image src={BlogTwo} alt="" fill className="object-contain" />
      </div>

      <div className="my-[60px] md:my-[150px]">
        <p className="text-[24px] leading-[44px]">
          You slept 8 hours. You drank your coffee. And yet, by 2:00 PM, you
          feel like you're walking through mud. Living in a fast-paced city like
          Dubai, it is easy to dismiss this as "just stress" or burnout. <br />{" "}
          <br />
          However, at <b> Smart Care Polyclinic </b>, fatigue is the #1
          complaint we hear from patients. Chronic tiredness is often your
          body's "check-engine light" for an underlying medical issue that needs
          attention. <br /> <br />
          Here are 5 medical reasons you might feel drained (and how our doctors
          can help): <br /> <br />
          <b> 1. Anemia (Iron Deficiency)</b> <br />
          If your body lacks iron, it can't produce enough hemoglobin, which
          carries oxygen to your muscles and brain. This is incredibly common in
          women and vegetarians. <br /> • <b> The symptoms:</b> You feel weak,
          your skin looks paler than usual, and you might get dizzy when
          standing up quickly.
          <br /> <br />
          <b> 2. Thyroid Issues (Hypothyroidism)</b> <br />
          Your thyroid controls your energy levels. If it's underactive, it's
          like your body is running on a battery that's only 10% charged. <br />
          • <b> The symptoms:</b> Unexplained weight gain, dry skin, and feeling
          cold when others are warm. This requires a specific blood test
          available at our Deira clinic.
          <br /> <br />
          <b> 3. Vitamin D Deficiency (The Dubai Problem)</b> <br />
          Despite living in a sunny country, most UAE residents spend their time
          indoors. This has led to a "silent epidemic" of Vitamin D deficiency,
          directly linked to low energy and low mood.
          <br /> <br />
          <b>4. Dehydration</b> <br />
          This sounds simple, but it's biological. If you are even{" "}
          <b> 2% dehydrated</b>, your cognitive function and energy levels
          plummet. In the UAE heat, this happens faster than you think.
          <br /> <br />
          <b> 5. "Silent" Sleep Apnea </b> <br /> You might be "sleeping" for 8
          hours but waking up micro-times throughout the night due to breathing
          issues, preventing deep REM sleep. <br /> <br />{" "}
          <b> Stop Guessing, Start Testing</b> <br /> Don't just buy another
          double espresso. The difference between feeling exhausted and feeling
          energetic is often a simple diagnosis. <br /> <br />{" "}
          <b>
            {" "}
            Visit Smart Care Polyclinic in Deira for a comprehensive 'Fatigue
            Panel' blood test. Get your results—and your energy—back today.
          </b>
        </p>
      </div>
    </div>
  );
}
