import Image from "next/image";
import BlogFive from "../../../public/blog_five.jpg";
import { SITE_URL } from "@/lib/site";

export const metadata = {
  // absolute: the post title already names the clinic, so the root
  // template's " | Smart Care Polyclinic Dubai" would repeat it.
  title: { absolute: "Your Skin is Your Body's Billboard" },
  description:
    "Persistent skin issues may signal internal health problems. Our GP doctors at Smart Care Polyclinic Deira can find the root cause.",
  alternates: {
    canonical: `${SITE_URL}/blogs/blog_five`,
  },
  openGraph: {
    title: "Your Skin is Your Body's Billboard",
    description:
      "Persistent skin issues may signal internal health problems. Our GP doctors at Smart Care Polyclinic Deira can find the root cause.",
    url: `${SITE_URL}/blogs/blog_five`,
    type: "article",
    images: [{ url: `${SITE_URL}/blog_five.jpg` }],
  },
};

export default function BlogDetail() {
  return (
    <div className="mx-[7vw] mt-[50px]">
      <h1 className="text-[44px] font-[600]">
        Your Skin is Your Body's Billboard
      </h1>
      <div className="relative h-[400px] md:h-[600px] mt-[24px] w-full rounded-[12px] overflow-hidden">
        <Image src={BlogFive} alt="" fill className="object-contain" />
      </div>

      <div className="my-[60px] md:my-[150px]">
        <p className="text-[24px] leading-[44px]">
          We often treat our skin as a separate entity—something to be scrubbed,
          polished, and covered with makeup. But biologically, your skin is a
          map of your internal health. <br /> <br />
          When your liver, thyroid, or hormones are struggling, they send
          distress signals to the surface. At Smart Care Polyclinic, we believe
          in treating the root cause, not just the symptom. <br /> <br />
          Before you invest in another expensive facial or cream, look in the
          mirror. Is your body trying to tell you something? <br /> <br />
          <b> 1. Jawline Acne: The Hormonal Red Flag</b> <br />
          Acne on the forehead or cheeks is often due to oil or sweat. But
          cystic, painful acne along the jawline and chin is almost exclusively
          hormonal. <br />
          • The Cause: In women, this can be a primary sign of PCOS (Polycystic
          Ovary Syndrome), a very common condition in the UAE. It indicates an
          excess of androgens (male hormones) stimulating oil glands. <br />
          • The Fix: No amount of face wash will cure PCOS. You need a medical
          evaluation to balance your hormones. <br /> <br />
          <b>2. Dark Velvety Patches: The Diabetes Warning</b> <br />
          Have you noticed darkening skin around your neck, armpits, or
          knuckles? It might look like "dirt" that won't wash off. <br />
          • The Cause: This is a condition called Acanthosis Nigricans. It is a
          major warning sign of Insulin Resistance or Pre-Diabetes. High insulin
          levels in your blood cause skin cells to reproduce too rapidly,
          creating dark, velvety patches. <br />
          • The Fix: This requires an immediate blood sugar test (HbA1c).
          Catching this early can prevent Type 2 Diabetes. <br /> <br />
          <b>3. Pale Skin & Fatigue: The Oxygen Gap</b> <br />
          If your friends ask if you are feeling sick because you look "washed
          out," or if your inner eyelids look pale instead of pink, pay
          attention. <br />
          • The Cause: This is the hallmark of Iron Deficiency Anemia. If you
          don't have enough red blood cells, your skin loses its rosy color.
          This is often accompanied by brittle nails and hair loss. <br />
          • The Fix: An Iron panel blood test. If confirmed, medical-grade iron
          supplements can restore your "glow" (and your energy) in weeks. <br />{" "}
          <br />
          <b>4. Chronic Dryness & Hair Loss: The Thyroid Connection</b> <br />
          Dry skin in the UAE AC is normal. But if your skin feels like
          sandpaper despite lotion, and you are losing hair from your eyebrows
          or scalp... <br />
          • The Cause: It could be Hypothyroidism. Your thyroid hormone
          regulates skin cell turnover. When it slows down, dead cells pile up,
          leading to rough, dry texture. <br />
          • The Fix: A TSH (Thyroid Stimulating Hormone) test. Correcting your
          thyroid levels often clears up skin issues faster than any
          moisturizer. <br /> <br />
          Beauty Comes from the Inside Out <br />
          If you are struggling with persistent skin issues, stop guessing at
          the pharmacy aisle. <br /> <br />
          <b>
            At Smart Care Polyclinic in Deira, our General Practitioners can run
            a comprehensive "Health & Hormones" panel. We check your blood
            sugar, thyroid, iron, and hormone levels to find the internal source
            of your external problem. <br /> <br />
            Your skin is talking. Are you listening? Book a consultation with a
            Smart Care doctor today to find the root cause of your skin
            concerns.
          </b>
        </p>
      </div>
    </div>
  );
}
