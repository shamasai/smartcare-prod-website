import Image from "next/image";
import BlogOne from "../../../public/smartcare_blog1.jpg";
import { SITE_URL } from "@/lib/site";

export const metadata = {
  // absolute: the post title already names the clinic, so the root
  // template's " | Smart Care Polyclinic Dubai" would repeat it.
  title: { absolute: "Can AI Really Diagnose Me? | Smart Care Polyclinic Dubai" },
  description:
    "Is AI safe for medical diagnosis? At Smart Care Polyclinic in Deira, we combine advanced AI technology with expert human doctors for 100% accuracy.",
  alternates: {
    canonical: `${SITE_URL}/blogs/blog_one`,
  },
  openGraph: {
    title: "Can AI Really Diagnose Me? The Future of Healthcare at Smart Care Polyclinic",
    description:
      "Is AI safe for medical diagnosis? At Smart Care Polyclinic in Deira, we combine advanced AI technology with expert human doctors for 100% accuracy.",
    url: `${SITE_URL}/blogs/blog_one`,
    type: "article",
    images: [{ url: `${SITE_URL}/smartcare_blog1.jpg` }],
  },
};

export default function BlogDetail() {
  return (
    <div className="mx-[7vw] mt-[50px]">
      <h1 className="text-[44px] font-[600]">
        Can AI Really Diagnose Me? Why Smart Care Polyclinic Uses AI to Upgrade
        Your Health
      </h1>
      <div className="relative h-[400px] md:h-[600px] mt-[24px] w-full rounded-[12px] overflow-hidden">
        <Image src={BlogOne} alt="" fill className="object-contain" />
      </div>

      <div className="my-[60px] md:my-[150px]">
        <p className="text-[24px] leading-[44px]">
          If you've ever Googled your symptoms late at night and convinced
          yourself you have a rare tropical disease, you know that technology
          and health don't always mix well. The internet is full of
          misinformation. <br /> <br />
          But <b> Medical AI </b>is different. It is not just a search engine.
          It is a sophisticated tool that is changing how we get diagnosed—for
          the better. <b> At Smart Care Polyclinic</b>, we are often asked: "Can
          a computer really replace a human doctor?" <br /> <br />
          The short answer is: <b> No. But it makes our doctors better</b>.{" "}
          <br /> <br />
          <b>
            {" "}
            1. It's Not "Robot vs. Doctor." It's "Doctor with Superpowers."{" "}
          </b>{" "}
          <br />
          Imagine if your doctor could read <b>
            {" "}
            10 million medical journals
          </b>{" "}
          in the blink of an eye before they even said "hello" to you. That is
          exactly what the AI tools at Smart Care Polyclinic do. They scan
          patterns in your symptoms, blood work, and history against a massive
          global database of medical knowledge. This allows our team in Deira to
          catch things that human eyes might miss, such as subtle patterns in an
          X-ray or a rare drug interaction that standard screenings overlook.
          <br /> <br />
          <b> 2. Reducing "Human Error" in Dubai Healthcare</b> <br />
          Doctors are brilliant, but they are also human. They get tired, they
          get stressed, and they have bad days. AI doesn't need coffee breaks.
          It doesn't get "decision fatigue." Recent studies show AI can spot
          certain conditions—like skin cancer or early-stage pneumonia—with
          greater accuracy than standard screenings. By integrating this
          technology into our clinic, <b> Smart Care Polyclinic </b> ensures
          that your diagnosis is double-checked before you even leave the room.
          <br /> <br />
          <b> 3. You Still Get the Human Touch</b> <br />
          We know that healing is about more than just data. That is why Smart
          Care Polyclinic uses a <b> "Human-in-the-Loop" </b> system. <br /> •
          The <b> AI</b>
          handles the data analysis and risk assessment. <br /> • Our real,
          experienced <b> doctors </b> review that data, look you in the eye,
          and make the final, personalized decision. <br /> You don't have to
          choose between advanced technology and a caring doctor. At Smart Care
          Polyclinic, you get the speed of AI combined with the empathy of
          expert physicians.
          <br /> <br />
          <b>
            Book your consultation at Smart Care Polyclinic today. Experience
            healthcare that is faster, smarter, and focused on you.
          </b>
        </p>
      </div>
    </div>
  );
}
