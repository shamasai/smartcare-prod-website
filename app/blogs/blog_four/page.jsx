import Image from "next/image";
import BlogFour from "../../../public/blog_four.jpg";
import { SITE_URL } from "@/lib/site";

export const metadata = {
  // absolute: the post title already names the clinic, so the root
  // template's " | Smart Care Polyclinic Dubai" would repeat it.
  title: { absolute: "Vitamin D Deficiency in Dubai: The Sun Paradox" },
  description:
    "Living in sunny Dubai but still Vitamin D deficient? Learn why this happens and get tested at Smart Care Polyclinic in Deira.",
  alternates: {
    canonical: `${SITE_URL}/blogs/blog_four`,
  },
  openGraph: {
    title: "Vitamin D Deficiency in Dubai: The Sun Paradox",
    description:
      "Living in sunny Dubai but still Vitamin D deficient? Learn why this happens and get tested at Smart Care Polyclinic in Deira.",
    url: `${SITE_URL}/blogs/blog_four`,
    type: "article",
    images: [{ url: `${SITE_URL}/blog_four.jpg` }],
  },
};

export default function BlogDetail() {
  return (
    <div className="mx-[7vw] mt-[50px]">
      <h1 className="text-[44px] font-[600]">
        Vitamin D Deficiency in Dubai (The "Sun Paradox") <br />
        The Dubai Paradox: Why We Are Low on "The Sunshine Vitamin"
      </h1>
      <div className="relative h-[400px] md:h-[600px] mt-[24px] w-full rounded-[12px] overflow-hidden">
        <Image src={BlogFour} alt="" fill className="object-contain" />
      </div>

      <div className="my-[60px] md:my-[150px]">
        <p className="text-[24px] leading-[44px]">
          It seems impossible. We live in a city with year-round sunshine. Yet,
          medical studies suggest that nearly 80% of the UAE population suffers
          from Vitamin D deficiency. <br /> <br />
          At Smart Care Polyclinic, patients often ask us: "How can I be
          deficient when I live in the desert?"
          <br />
          <br />
          The answer lies in our lifestyle. Between the intense heat keeping us
          indoors, the tinted windows of our cars, and the clothing we wear for
          modesty or sun protection, our skin rarely gets the direct exposure
          needed to synthesize Vitamin D naturally. <br /> <br />
          Vitamin D is not just a vitamin; it acts as a pro-hormone that
          regulates your immune system, bone density, and mental health. When
          your levels drop, your entire body struggles. <br /> <br />
          3 Major Warning Signs You Are Deficient <br /> <br />
          Most people ignore these symptoms or attribute them to "just getting
          older" or "work stress." <br /> <br />
          <b> 1. The "Blues" & Mood Swings</b> <br />
          Vitamin D receptors are abundant in the areas of the brain involved in
          depression and anxiety. <br /> • The Science: Vitamin D helps regulate
          serotonin (the "happy hormone"). <br /> • The Symptom: If you feel
          consistently "down," anxious, or irritable—especially during the
          hotter months when you stay inside—it is likely not just stress. It
          could be a chemical imbalance caused by low Vitamin D.
          <br /> <br />
          <b>2. Frequent Sickness & Slow Healing</b> <br />
          Vitamin D is the fuel your immune system uses to fight off bacteria
          and viruses. <br /> • The Symptom: Do you catch every flu that goes
          around the office? Do small cuts or bruises take weeks to heal? This
          is a classic sign that your immune system is running on empty.
          <br /> <br />
          <b>3. Unexplained Bone & Back Pain</b> <br />
          Vitamin D is essential for calcium absorption. Without it, your body
          steals calcium from your bones to function. <br /> • The Symptom: This
          often manifests as a dull ache in the lower back, hips, or ribs. In
          severe cases, long-term deficiency in adults leads to Osteomalacia
          (softening of the bones), increasing the risk of fractures later in
          life.
          <br /> <br />
          <b> Who is Most at Risk?</b> <br />
          While everyone in Dubai is at risk, you should be extra vigilant if:{" "}
          <br />
          • You have darker skin: Melanin acts as a natural sunscreen, meaning
          you need more sun exposure than someone with fair skin to produce the
          same amount of Vitamin D. <br />
          • You work in an office: 9-to-5 indoor jobs prevent midday sun
          exposure (the most effective time for synthesis). <br />
          • You are overweight: Vitamin D is fat-soluble, meaning body fat
          "traps" it, making it less available for the body to use.
          <br /> <br />
          <b> How to Fix It safely</b> <br />
          Many patients make the mistake of buying random supplements from the
          pharmacy. This can be dangerous. Vitamin D is fat-soluble, meaning it
          builds up in your system. Taking too much (toxicity) can damage your
          kidneys. <br /> <br />
          The Smart Care Approach: <br />
          1. Test, Don't Guess: Visit our lab in Deira for a quick blood test to
          determine your exact levels. <br />
          2. Precision Dosing: Our doctors will prescribe the exact dosage
          (e.g., a weekly booster vs. a daily maintenance dose) based on your
          severity. <br />
          3. Monitor: We re-check your levels after 3 months to ensure you are
          back in the "Safe Zone." <br /> <br />
          <b>
            Don't let a hidden deficiency slow you down. Book your Vitamin D
            screening at Smart Care Polyclinic today and get your energy back.
          </b>
        </p>
      </div>
    </div>
  );
}
