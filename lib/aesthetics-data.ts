/**
 * Smart Aesthetics — treatment catalogue.
 *
 * Single source of truth for /aesthetics and /aesthetics/[slug]. The hub grid,
 * the category tabs, the concern band, the detail page, the switcher, the
 * related cards, the sitemap and all structured data derive from this file, so
 * adding or editing a treatment is a change here and nowhere else.
 *
 *   slug        url key — must match the object key and the route segment
 *   name        display name; upper-cased on the hub card, used in the <h1>
 *   category    must be one of CATEGORIES (drives the hub's tab filter)
 *   hook        first-person line shown in quotes — the "sounds like you?" voice
 *   tagline     one clause, no trailing full stop (it is sentence-joined on the hub)
 *   helpsWith   short concern phrases; [0..2] become the "GOOD FOR" stat,
 *               [0..2] become the hub's "Helps with …" line (lower-cased)
 *   time        appointment length
 *   downtime    MUST contain an em dash — everything before it is the short form
 *               shown on the hub card and in the "DOWNTIME" stat
 *   what/how    prose sections on the treatment page
 *   benefits    4-ish bullet points
 *   areas       body areas, rendered as pills
 *   results     what to realistically expect, and when
 *   suitFor     who it may suit — deliberately hedged, a doctor decides
 *   aftercare   side effects and aftercare bullets
 *   faqs        [{ q, a }] — the first is open by default
 *   related     slugs of 3 other treatments
 *
 * Medical copy rule: describe, never promise. Every entry goes through a
 * consultation, so nothing here should read as a guaranteed outcome.
 */

export type Category =
  | "All"
  | "Skin Boosters"
  | "Injectables"
  | "Laser & Devices"
  | "Facials"
  | "Wellness"
  | "Hair";

export interface Faq {
  q: string;
  a: string;
}

/**
 * The wording that must appear under any results or illustrative image.
 *
 * Held here as a constant and rendered by the component rather than typed per
 * treatment, so it cannot be edited away, shortened, or forgotten on one page.
 */
export const RESULTS_DISCLAIMER =
  "There is no guarantee that the result will be the same, as it might vary " +
  "from one individual to another. Results and risks vary depending on the " +
  "patient and treatment. A consultation is required to determine suitability.";

/**
 * A before-and-after pair for a treatment.
 *
 * `note` is for the specifics of the pair — how long after, how many sessions.
 * The disclaimer above is rendered underneath regardless of what is set here.
 */
export interface BeforeAfter {
  /** Path under /public, e.g. "/results/profhilo-before.jpg". */
  before: string;
  after: string;
  /** Describes what is shown; required for the images to be accessible. */
  alt: string;
  /** Timeframe and number of sessions. Optional — the disclaimer is not. */
  note?: string;
  /** Who supplied the images, and under what permission. */
  credit?: string;
}

export interface Treatment {
  slug: string;
  name: string;
  category: Exclude<Category, "All">;
  hook: string;
  tagline: string;
  helpsWith: string[];
  time: string;
  /** Must contain an em dash — the text before it is the short form. */
  downtime: string;
  what: string;
  how: string;
  benefits: string[];
  areas: string[];
  results: string;
  suitFor: string;
  aftercare: string[];
  faqs: Faq[];
  related: string[];
  /**
   * Before-and-after imagery for this treatment.
   *
   * Deliberately empty on every treatment right now, for two reasons:
   *
   *   1. No such photographs exist in /public — there is nothing to point at.
   *   2. DHA advertising rules restrict before-and-after imagery in medical
   *      advertising, and a DHA-licensed clinic publishing it without written
   *      clearance is taking a real regulatory risk. Consent from every
   *      pictured patient is a separate requirement on top.
   *
   * The rendering is built and wired (components/before-after.tsx), so adding
   * a `beforeAfter` block here is all that is needed once the clinic has
   * cleared both. Nothing renders while it is absent.
   */
  beforeAfter?: BeforeAfter;
}

export interface Concern {
  name: string;
  slugs: string[];
}

export const CATEGORIES: Category[] = [
  "All",
  "Skin Boosters",
  "Injectables",
  "Laser & Devices",
  "Facials",
  "Wellness",
  "Hair",
];

export const TREATMENTS: Record<string, Treatment> = {
  "profhilo": {
    slug: "profhilo",
    name: "Profhilo",
    category: "Skin Boosters",
    hook: "My skin looks tired even when I'm not",
    tagline: "Injectable hyaluronic acid that hydrates and firms from within",
    helpsWith: ["Skin laxity", "Dull, dehydrated skin", "Fine lines", "Crepey texture"],
    time: "30 minutes",
    downtime: "None — small raised bumps settle within a few hours",
    what:
      "Profhilo is a stabilised hyaluronic acid injected just under the skin to hydrate and remodel it, rather than to add volume or change your shape. It is often described as a bio-remodelling treatment: the aim is skin that looks better hydrated and a little firmer, not skin that looks filled. Because it spreads through the tissue instead of holding a shape, it will not give you sharper cheekbones or a different jawline — if that is what you are after, a doctor will tell you so and talk you through the alternatives.",
    how:
      "Ten small injections are placed across the face at five fixed points on each side, chosen because they are anatomically safe and let the product disperse evenly. The hyaluronic acid draws water into the tissue straight away, and over the following weeks it stimulates the skin's own collagen and elastin production. A standard course is two sessions four weeks apart, with a top-up at around six months if your doctor recommends one.",
    benefits: [
      "Improves hydration across the whole face rather than one spot",
      "Softens crepey texture on the neck, décolletage and hands",
      "No change to your facial proportions — it does not add volume",
      "Ten injection points, so a short appointment with minimal discomfort",
    ],
    areas: ["Face", "Neck", "Décolletage", "Hands", "Upper arms"],
    results:
      "Most people notice better hydration and light reflection within a couple of weeks. The firming effect builds more slowly and is usually judged after the second session, around six to eight weeks from the start. Effects typically last six to nine months and vary with age, skin condition and lifestyle.",
    suitFor:
      "Often considered from the late twenties onwards for skin that reads dull, dehydrated or slightly lax, and by people who want an improvement in skin quality without looking treated. It is not suitable during pregnancy or breastfeeding, or with an active skin infection at the injection site.",
    aftercare: [
      "Small raised bumps at each injection point are expected and usually flatten within four to twenty-four hours.",
      "Mild redness, tenderness or bruising can occur; makeup can usually go back on the next day.",
      "Avoid saunas, steam rooms, intense exercise and facial massage for twenty-four hours.",
      "Contact the clinic if you have increasing pain, blanching of the skin, or swelling that worsens after day two.",
    ],
    faqs: [
      {
        q: "Will it change how my face looks?",
        a: "It should not. Profhilo spreads through the tissue rather than holding a shape, so it improves skin quality without adding contour or volume. If your goal is more definition, a filler consultation is the honest answer, and the doctor will say so.",
      },
      {
        q: "How many sessions will I need?",
        a: "The standard protocol is two sessions four weeks apart. Whether you need maintenance after that — usually at around six months — depends on how your skin responds, and is reviewed rather than assumed.",
      },
      {
        q: "Does it hurt?",
        a: "Most people describe it as a brief sting at each of the ten points. Topical numbing cream is available if you would prefer it, and the whole appointment takes about thirty minutes.",
      },
      {
        q: "Can I have it with Botox or fillers?",
        a: "Frequently, yes, though not always on the same day. Your doctor will sequence the treatments so each one can be assessed properly.",
      },
    ],
    related: ["jalupro", "mesotherapy", "rf-microneedling"],
  },

  "jalupro": {
    slug: "jalupro",
    name: "Jalupro",
    category: "Skin Boosters",
    hook: "The lines under my eyes have started to stay",
    tagline: "An amino acid and hyaluronic acid booster for thin, tired-looking skin",
    helpsWith: ["Under-eye lines", "Thin skin", "Dull complexion", "Early fine lines"],
    time: "30 minutes",
    downtime: "Minimal — redness for a few hours",
    what:
      "Jalupro combines hyaluronic acid with amino acids — the raw material the skin uses to build collagen. It is a bio-revitalisation treatment aimed at skin that has become thin, dull or finely lined, and it is one of the few boosters commonly used in the delicate area under the eyes. It does not lift, and it does not fill hollows; it works on the quality of the skin itself.",
    how:
      "The solution is delivered through a series of very fine microinjections across the treatment area. The amino acids give fibroblasts the building blocks for new collagen, while the hyaluronic acid hydrates immediately. A typical course is four sessions spaced one to two weeks apart, because the effect is cumulative rather than immediate.",
    benefits: [
      "One of the few boosters suited to the under-eye area",
      "Improves fine lines and skin thinness rather than masking them",
      "Very fine needles, so the appointment is quick and well tolerated",
      "Works alongside Botox and fillers as part of a wider plan",
    ],
    areas: ["Under-eye area", "Face", "Neck", "Décolletage", "Hands"],
    results:
      "Skin usually looks better hydrated within days, while the improvement in fine lines and skin thickness builds across the course and is best judged four to six weeks after the final session. Maintenance is typically discussed at six-monthly intervals.",
    suitFor:
      "Often suggested for people in their thirties and beyond with fine crêpey lines, thin skin or a dull complexion — particularly under the eyes, where fillers are not always appropriate. Dark circles caused by pigment or by genuine hollowing need a different approach, which the consultation will identify.",
    aftercare: [
      "Redness and small injection marks are common and usually settle within a few hours.",
      "Bruising under the eyes is possible; it is easily covered and typically clears within a week.",
      "Skip makeup on the treated area for the rest of the day and avoid heat treatments for twenty-four hours.",
      "Daily SPF matters more than usual while the skin is remodelling.",
    ],
    faqs: [
      {
        q: "Will this get rid of my dark circles?",
        a: "Only sometimes. If the darkness comes from thin, crêpey skin then improving skin quality helps. If it comes from pigmentation or from true hollowing under the eye, Jalupro is the wrong tool and your doctor will say which one fits.",
      },
      {
        q: "Why four sessions?",
        a: "The amino acids work by feeding an ongoing repair process, so the result is cumulative. A single session gives hydration; the structural improvement comes from the full course.",
      },
      {
        q: "How is it different from Profhilo?",
        a: "Profhilo is pure hyaluronic acid and is best for laxity and hydration over larger areas. Jalupro adds amino acids and is favoured for thin, finely lined skin and for the under-eye area.",
      },
    ],
    related: ["profhilo", "mesotherapy", "fillers"],
  },

  "mesotherapy": {
    slug: "mesotherapy",
    name: "Mesotherapy",
    category: "Skin Boosters",
    hook: "I want my skin to glow without anything dramatic",
    tagline: "Microinjections of vitamins, hyaluronic acid and peptides tailored to your skin",
    helpsWith: ["Dull skin", "Uneven tone", "Hair thinning", "Congested skin"],
    time: "30–45 minutes",
    downtime: "Minimal — light redness on the day",
    what:
      "Mesotherapy delivers a tailored cocktail of vitamins, minerals, hyaluronic acid and peptides into the upper layers of the skin, where topical products struggle to reach in any meaningful quantity. The mix is chosen for your skin at the consultation, and the same technique is used on the scalp to support hair that has started to thin.",
    how:
      "A series of very superficial microinjections is placed across the treatment area, either by hand or with a mesotherapy device that keeps the depth consistent. The ingredients sit where they can be used directly by the skin, and the micro-injuries themselves prompt a mild repair response. A course of four to six sessions two to four weeks apart is usual, followed by maintenance.",
    benefits: [
      "The formula is mixed for your skin rather than off a fixed menu",
      "Also used on the scalp for early hair thinning",
      "Comfortable enough to fit around a working day",
      "Layers well with facials and energy-device treatments",
    ],
    areas: ["Face", "Neck", "Décolletage", "Scalp", "Hands"],
    results:
      "A brightening effect is often visible after the first two sessions. Tone and texture improve gradually across the course. Scalp mesotherapy is slower still — hair cycles mean three to six months before any change can be judged fairly.",
    suitFor:
      "Suggested for dull, tired or uneven skin, and for early hair thinning where the cause has been assessed. Because the formulation is bespoke, existing conditions and allergies are reviewed carefully before anything is mixed.",
    aftercare: [
      "Expect pinprick marks and light redness for a few hours; some people bruise slightly.",
      "Leave the skin bare for the rest of the day and avoid actives such as retinoids or acids for forty-eight hours.",
      "No swimming, sauna or heavy exercise for twenty-four hours.",
      "Tell the clinic about any allergy history before the session — the mix is adjusted, not standard.",
    ],
    faqs: [
      {
        q: "What actually goes into the injection?",
        a: "It depends on what your skin needs — typically hyaluronic acid with a combination of vitamins, antioxidants and peptides. Your doctor will tell you exactly what is in your mix and why before you agree to it.",
      },
      {
        q: "Does it work for hair loss?",
        a: "It can support thinning hair where follicles are still active, and it is usually one part of a plan rather than the whole answer. Hair loss has many causes, so blood tests and an examination come first.",
      },
      {
        q: "How soon will I see a difference?",
        a: "Skin brightness often shows early, within the first couple of sessions. Anything structural — texture, tone, hair — needs the full course and a few months of patience.",
      },
    ],
    related: ["hydrafacial", "profhilo", "jalupro"],
  },

  "botox": {
    slug: "botox",
    name: "Botox",
    category: "Injectables",
    hook: "I look angry in photos when I'm perfectly happy",
    tagline: "Muscle-relaxing injections that soften expression lines",
    helpsWith: ["Frown lines", "Crow's feet", "Forehead lines", "Excessive sweating"],
    time: "15–20 minutes",
    downtime: "None — back to your day immediately",
    what:
      "Botox is a purified botulinum toxin type A that temporarily reduces the contraction of specific muscles. Where a line is caused by repeated movement — frowning, squinting, raising the brows — relaxing that muscle softens the line and slows its progression. Lines that are etched into the skin at rest will improve less, and a doctor should tell you which of yours are which before you book.",
    how:
      "Small, precisely placed injections are made into the target muscles using a very fine needle. The effect begins at three to five days, peaks at around two weeks and wears off gradually as nerve signalling returns, usually over three to four months. Dosage and placement are chosen for your anatomy and how strong your muscles actually are, which is why a review appointment at two weeks is part of the treatment rather than an upsell.",
    benefits: [
      "Softens frown, forehead and eye lines without surgery",
      "A short appointment with no recovery time",
      "Also used medically for excessive underarm sweating and jaw clenching",
      "Fully reversible over time — nothing is permanent",
    ],
    areas: ["Frown lines", "Forehead", "Crow's feet", "Underarms", "Jaw (clenching)"],
    results:
      "Movement starts to soften from day three to five, with the full effect at around two weeks. Most people return every three to four months. Treated conservatively, expression is retained — a completely frozen look is a dosing choice, not an inevitability, and it is worth saying at the consultation if you want to avoid it.",
    suitFor:
      "Commonly considered by people whose expression lines have started to show at rest, and by those wanting to slow their progression. It is not suitable during pregnancy or breastfeeding, or for people with certain neuromuscular conditions — which is one of the reasons the medical history is taken properly.",
    aftercare: [
      "Small raised marks at the injection points settle within fifteen to thirty minutes.",
      "Stay upright for four hours and avoid rubbing or massaging the area that day.",
      "No sauna, steam room or strenuous exercise for twenty-four hours.",
      "Rarely, a treated muscle relaxes more than intended and a brow or lid can sit lower; this is temporary, and the clinic should see you if it happens.",
    ],
    faqs: [
      {
        q: "Will I still be able to make expressions?",
        a: "That is a matter of dose and placement. Tell your doctor at the consultation that you want to keep movement — a conservative dose softens the line while leaving expression intact, and it can always be topped up at the two-week review.",
      },
      {
        q: "How long does it last?",
        a: "Typically three to four months. Strong muscles, high metabolism and regular intense exercise can shorten it. The first few treatments sometimes wear off a little faster than later ones.",
      },
      {
        q: "What if I don't like it?",
        a: "It wears off. There is no reversal agent, but the effect is temporary by design and fully resolves as nerve signalling returns.",
      },
      {
        q: "Is it safe?",
        a: "Botulinum toxin has been used cosmetically for decades and has a well-documented safety profile in trained hands at cosmetic doses. Risk comes from technique and from unassessed medical history, which is why every treatment here follows a doctor consultation.",
      },
    ],
    related: ["fillers", "profhilo", "rf-microneedling"],
  },

  "fillers": {
    slug: "fillers",
    name: "Dermal Fillers",
    category: "Injectables",
    hook: "My face has lost definition and I can see it",
    tagline: "Hyaluronic acid gels that restore volume and contour",
    helpsWith: ["Lost volume", "Nasolabial folds", "Lip shape", "Undefined jawline"],
    time: "30–45 minutes",
    downtime: "1–2 days — swelling and possible bruising",
    what:
      "Dermal fillers are hyaluronic acid gels of varying thickness placed under the skin to replace lost volume or to define a contour. Different products behave differently — a soft gel for lips is not the product used to support a cheek — and choosing correctly matters more than the brand name. Hyaluronic acid fillers can be dissolved with hyaluronidase, which is a meaningful safety advantage over permanent alternatives.",
    how:
      "After mapping the area, the filler is placed at a specific depth using a needle or a blunt cannula, depending on the site and the risk of bruising. The gel gives immediate structure and also attracts water, so the final result settles as swelling resolves. Work is usually staged across appointments rather than done all at once, because it is far easier to add than to take away.",
    benefits: [
      "Restores volume where it has been lost, with an immediate result",
      "Dissolvable if you are unhappy or if a correction is needed",
      "Product and depth chosen per area rather than one gel for everything",
      "Staged treatment keeps changes gradual and reversible",
    ],
    areas: ["Cheeks", "Lips", "Nasolabial folds", "Chin", "Jawline", "Temples"],
    results:
      "You will see a change on the day, though swelling means the honest assessment comes at two weeks. Longevity depends on the product and the area — roughly six to twelve months for lips and up to eighteen months for structural areas like cheeks and jawline.",
    suitFor:
      "Considered where volume loss or a lack of definition is the actual issue. If the concern is skin quality or laxity rather than volume, filler is the wrong answer and a good consultation will redirect you. Not suitable during pregnancy or breastfeeding, or over an active infection in the area.",
    aftercare: [
      "Swelling for two to three days is normal, and lips swell more than anywhere else.",
      "Bruising is possible and can last up to a week; arnica and cool compresses help.",
      "Avoid strenuous exercise, alcohol, saunas and facial treatments for forty-eight hours.",
      "Seek help the same day for severe or increasing pain, skin that turns pale or dusky, or any change in vision — these are rare but urgent.",
    ],
    faqs: [
      {
        q: "Will it look obvious?",
        a: "It should not, if the plan is conservative and staged. Overfilled results usually come from treating too much in one sitting. Building gradually across appointments is slower and gives a far better outcome.",
      },
      {
        q: "Can it be removed?",
        a: "Yes. Hyaluronic acid fillers can be dissolved with an enzyme called hyaluronidase, usually within a day or two. This is a key reason the clinic uses HA-based products rather than permanent ones.",
      },
      {
        q: "How long before I look normal after lip filler?",
        a: "Lips swell noticeably for the first forty-eight hours. Most people are comfortable in public by day three, and the settled result is visible at around two weeks.",
      },
      {
        q: "Is there anything serious to know about?",
        a: "Yes — rarely, filler can obstruct a blood vessel, which needs immediate treatment. It is uncommon, it is why anatomy and technique matter, and it is why you are given a direct number to call rather than an inbox.",
      },
    ],
    related: ["botox", "profhilo", "jalupro"],
  },

  "iv-revitalife": {
    slug: "iv-revitalife",
    name: "IV Revitalife",
    category: "Wellness",
    hook: "I'm running on empty and it shows in my face",
    tagline: "Doctor-assessed intravenous hydration and vitamin therapy",
    helpsWith: ["Dehydration", "Fatigue", "Post-travel recovery", "Nutrient deficiency"],
    time: "45–60 minutes",
    downtime: "None — resume your day afterwards",
    what:
      "IV Revitalife delivers fluids together with vitamins and minerals directly into the bloodstream, bypassing absorption in the gut. It is genuinely useful where someone is dehydrated or has a documented deficiency — and it is worth being straight about the rest: the evidence for IV vitamin drips as a general wellness measure in people who are already well nourished is limited. That is why this starts with an assessment, and why bloods are requested when the picture calls for it.",
    how:
      "A doctor reviews your history and symptoms, and orders blood tests if a deficiency is suspected. A cannula is placed in a vein in the arm and the infusion runs over roughly forty-five minutes while you sit in a treatment chair. The formulation is chosen for what the assessment found, and a nurse monitors you throughout.",
    benefits: [
      "Rehydration and replacement that does not depend on gut absorption",
      "Formulation follows an assessment, not a menu of package names",
      "Nurse-monitored throughout the infusion",
      "Blood tests arranged where a deficiency is genuinely suspected",
    ],
    areas: ["Whole body", "Post-travel recovery", "Post-illness recovery", "Nutritional support"],
    results:
      "People who are dehydrated often feel better within hours. Where a real deficiency is being corrected, the improvement follows the correction and may take a course. If your bloods are normal and you are well nourished, a doctor here will tell you that a drip is unlikely to add much — and that conversation is part of the service.",
    suitFor:
      "May suit people recovering from illness or long-haul travel, those with a confirmed deficiency, or anyone struggling to maintain hydration. It is not appropriate for people with certain heart or kidney conditions, and persistent fatigue deserves a diagnosis rather than a drip.",
    aftercare: [
      "Mild bruising or tenderness at the cannula site is the most common after-effect.",
      "Drink normally afterwards; the infusion supplements hydration, it does not replace it.",
      "Rarely, people react to a component of the mix — you are monitored during the infusion for exactly this reason.",
      "Report any redness, swelling or increasing pain at the cannula site over the following days.",
    ],
    faqs: [
      {
        q: "Does an IV drip really do more than a good multivitamin?",
        a: "When there is a genuine absorption problem or a real deficiency, yes — it bypasses the gut entirely. If you are well nourished and your bloods are normal, the honest answer is that the difference is small, and you should expect a doctor here to say so.",
      },
      {
        q: "Do I need blood tests first?",
        a: "If a deficiency is suspected or your symptoms suggest an underlying cause, yes. Treating fatigue with a drip without ever asking why you are tired is not good medicine.",
      },
      {
        q: "Is it safe?",
        a: "In a licensed clinic with a doctor assessment and nurse monitoring, it is well tolerated. The risks — infection at the site, fluid overload in people with heart or kidney disease, reaction to a component — are the reason the assessment is not optional.",
      },
    ],
    related: ["weight-loss", "mesotherapy", "hydrafacial"],
  },

  "laser-hair-removal": {
    slug: "laser-hair-removal",
    name: "Laser Hair Removal",
    category: "Laser & Devices",
    hook: "I'm tired of shaving the same places every week",
    tagline: "Medical-grade laser that reduces hair growth over a course of sessions",
    helpsWith: ["Unwanted hair", "Ingrown hairs", "Shaving irritation", "Folliculitis"],
    time: "15–60 minutes",
    downtime: "None — mild redness for a few hours",
    what:
      "Laser hair removal uses light absorbed by the pigment in the hair to heat and disable the follicle. It reduces hair over a course of sessions rather than removing it permanently in one go, and the phrase to hold onto is long-term reduction. It works on hair that carries pigment, which means grey, white and very fine blonde hair responds poorly — a doctor should tell you that before you pay for a package, not after.",
    how:
      "Because only follicles in their active growth phase respond, and only a fraction are active at any moment, sessions are spaced four to six weeks apart and six to eight are typically needed. The device settings are matched to your skin tone and hair type, with a test patch first. A cooling system protects the surface of the skin while the follicle is heated.",
    benefits: [
      "Progressive reduction in hair rather than repeated removal",
      "Fewer ingrown hairs and less shaving irritation over time",
      "Settings matched to skin tone, with a test patch before the first full session",
      "Treats areas from a small upper lip up to full legs",
    ],
    areas: ["Underarms", "Legs", "Bikini", "Face", "Back", "Chest"],
    results:
      "Shedding starts one to three weeks after each session, and most people see a meaningful reduction in density and thickness by the third or fourth. A realistic expectation after a full course is a large reduction with occasional maintenance, not a permanently bare area.",
    suitFor:
      "Best suited to hair with visible pigment. All skin tones can be treated with the correct device and settings, though darker skin needs a more conservative approach. Hormonal conditions such as PCOS can drive regrowth, so identifying them changes the plan and the expectations.",
    aftercare: [
      "Redness and slight swelling around each follicle for a few hours is normal and expected.",
      "No sun exposure, sunbeds or self-tan for two weeks before and after; SPF 50 on exposed areas.",
      "Avoid hot showers, sauna and exercise for twenty-four hours.",
      "Do not wax, pluck or thread between sessions — the follicle has to be present. Shaving is fine.",
    ],
    faqs: [
      {
        q: "Is it permanent?",
        a: "It is permanent reduction, not permanent removal. Expect a large drop in density and thickness after a full course, with occasional maintenance sessions. Anyone promising permanent removal is overselling it.",
      },
      {
        q: "Will it work on my skin tone?",
        a: "All skin tones can be treated with an appropriate device and settings — darker skin simply needs a more careful approach and a test patch. What matters more is the hair: pigmented hair responds, grey and very fine blonde hair largely does not.",
      },
      {
        q: "Why can't I wax between sessions?",
        a: "The laser targets the follicle, so the hair has to be there. Waxing, plucking and threading remove it. Shaving between sessions is fine and is what the clinic will ask you to do.",
      },
      {
        q: "Does it hurt?",
        a: "Most people describe a hot elastic-band snap. Modern cooling makes it very manageable, and sensitive areas like the bikini line are the ones people notice most.",
      },
    ],
    related: ["rf-microneedling", "hydrafacial", "mesotherapy"],
  },

  "rf-microneedling": {
    slug: "rf-microneedling",
    name: "RF Microneedling",
    category: "Laser & Devices",
    hook: "My pores and old acne scars still bother me",
    tagline: "Radiofrequency energy delivered into the dermis to remodel collagen",
    helpsWith: ["Acne scarring", "Enlarged pores", "Skin laxity", "Uneven texture"],
    time: "60 minutes",
    downtime: "2–3 days — redness like mild sunburn",
    what:
      "RF microneedling combines two things that each stimulate collagen and does them together: fine needles create controlled micro-channels, and radiofrequency energy is released from the needle tips into the deeper layer of the skin. Because the energy is delivered below the surface rather than through it, it can be used across a wide range of skin tones with a lower risk of pigmentation than many resurfacing lasers.",
    how:
      "Numbing cream is applied for about thirty minutes. The handpiece stamps across the treatment area, with needle depth and energy set for each zone — deeper on scarring, more conservative around the eyes. The controlled injury triggers wound healing, and new collagen is laid down over the following weeks. A course of three sessions four to six weeks apart is standard.",
    benefits: [
      "One of the more effective options for indented acne scarring",
      "Improves pore size and texture as well as firmness",
      "Lower pigmentation risk on darker skin than ablative resurfacing",
      "Depth and energy adjusted zone by zone across the face",
    ],
    areas: ["Face", "Neck", "Décolletage", "Acne scarring", "Stretch marks"],
    results:
      "Skin often looks smoother and tighter within a week or two, but collagen remodelling is slow: the real result builds over three to six months after the final session. Scarring in particular improves progressively rather than dramatically, and honest before-and-after photos are worth more than promises.",
    suitFor:
      "Considered for acne scarring, enlarged pores, early laxity and uneven texture. Active acne, current isotretinoin use and a tendency to keloid scarring all change the plan — sometimes to a different treatment entirely — which the consultation exists to establish.",
    aftercare: [
      "Expect redness and a warm, tight, sunburn-like feeling for two to three days, sometimes with light swelling on day one.",
      "Keep the skin bare for twenty-four hours, then plain moisturiser and SPF 50 daily.",
      "Pause retinoids, acids and vitamin C for five days; no sauna, swimming or intense exercise for forty-eight hours.",
      "Tiny scabs or dry flaking around day three are normal — let them come away on their own.",
    ],
    faqs: [
      {
        q: "How much will my acne scars improve?",
        a: "Most people see a meaningful improvement over a course, not complete resolution. Rolling and boxcar scars respond better than deep ice-pick scars, and your doctor should tell you which type you have and what that means at the consultation.",
      },
      {
        q: "Is it safe for darker skin?",
        a: "Generally yes — the radiofrequency energy is delivered below the surface rather than absorbed by pigment, so the risk of post-inflammatory pigmentation is lower than with ablative lasers. Settings are still adjusted, and sun protection afterwards is non-negotiable.",
      },
      {
        q: "How many sessions do I need?",
        a: "Usually three, spaced four to six weeks apart. Significant scarring sometimes needs more, which is reviewed as you go rather than sold upfront.",
      },
      {
        q: "Can I wear makeup afterwards?",
        a: "Not for twenty-four hours. After that, mineral makeup is usually fine, though most people prefer to wait until the redness has settled on day two or three.",
      },
    ],
    related: ["hydrafacial", "profhilo", "mesotherapy"],
  },

  "hydrafacial": {
    slug: "hydrafacial",
    name: "HydraFacial",
    category: "Facials",
    hook: "I have an event on Thursday and my skin isn't ready",
    tagline: "A medical-grade cleanse, exfoliation, extraction and hydration in one session",
    helpsWith: ["Congested pores", "Dull skin", "Blackheads", "Dehydration"],
    time: "30–45 minutes",
    downtime: "None — makeup straight afterwards if you want it",
    what:
      "A HydraFacial uses a vortex tip to cleanse and exfoliate, lift out the contents of congested pores, and push hydrating serums into the skin — in a single pass, without the pinching and pressure of manual extractions. It is the treatment people book before an event, because the improvement is immediate and there is nothing to recover from. It is a skin-health treatment, not an anti-ageing one.",
    how:
      "The session runs through set steps: a gentle exfoliating cleanse, a mild acid peel, vortex extraction under suction, then infusion of antioxidant and hyaluronic acid serums. Boosters can be added for pigmentation, congestion or sensitivity. It is often used as monthly maintenance alongside more active treatments.",
    benefits: [
      "Visible result the same day with no recovery time",
      "Extractions by suction rather than by squeezing",
      "Serums can be adjusted for congestion, pigmentation or sensitivity",
      "Comfortable enough that most people find it relaxing",
    ],
    areas: ["Face", "Neck", "Décolletage", "Back"],
    results:
      "Skin looks brighter, clearer and better hydrated immediately, and typically holds for around a week. Monthly sessions are usual for anyone treating ongoing congestion or dullness, and it pairs well with a proper home routine — which the therapist will talk through honestly.",
    suitFor:
      "Suits most skin types, including sensitive skin, and is a good starting point for anyone new to treatments. Active, inflamed acne or rosacea flares may need a modified protocol or a different treatment altogether.",
    aftercare: [
      "Very little is needed — makeup can go on straight away if you want it.",
      "Occasional light redness settles within an hour or two.",
      "Skip retinoids and acids for twenty-four hours, and wear SPF as usual.",
      "Congested skin sometimes purges briefly in the days after a first session as pores clear.",
    ],
    faqs: [
      {
        q: "Can I have it the day before an event?",
        a: "Yes — that is one of the main reasons people book it. There is no downtime, and skin usually looks its best on the day itself and the day after.",
      },
      {
        q: "How often should I have one?",
        a: "Monthly is typical if you are treating ongoing congestion or dullness. As an occasional pre-event treatment, whenever you need it.",
      },
      {
        q: "Will it clear my acne?",
        a: "It helps with congestion, blackheads and dullness, and it can be a useful part of a plan. Genuine inflammatory acne is a medical condition and needs medical treatment — a doctor here will say so rather than sell you a course of facials.",
      },
    ],
    related: ["mesotherapy", "rf-microneedling", "profhilo"],
  },

  "weight-loss": {
    slug: "weight-loss",
    name: "Medical Weight Loss",
    category: "Wellness",
    hook: "I've done every diet and nothing holds",
    tagline: "Doctor-led weight management with medication where it is clinically appropriate",
    helpsWith: ["Weight management", "Metabolic health", "Appetite regulation", "Long-term maintenance"],
    time: "45 minutes",
    downtime: "None — an ongoing programme, not a procedure",
    what:
      "This is a medical programme, not an aesthetic package. It begins with a doctor consultation, measurements and blood tests to understand what is actually driving the weight — thyroid function, insulin resistance, medications and sleep all matter. Where it is clinically appropriate, prescription medication such as a GLP-1 receptor agonist may be offered as part of the plan. These are prescription-only medicines with real side effects and clear eligibility criteria; they are not dispensed on request, and they work alongside nutrition and activity changes rather than instead of them.",
    how:
      "After the initial assessment and bloods, your doctor sets a plan with a target rate of loss and a review schedule. If medication is included, it is started at a low dose and titrated upward with monitoring at each step. Follow-ups track weight, measurements, side effects and bloods, and cover the part that decides long-term outcomes: what happens when the medication stops.",
    benefits: [
      "Investigates the cause rather than treating the number",
      "Prescribing decisions made by a DHA-licensed doctor against clear criteria",
      "Dose titration with monitoring, not a fixed package",
      "An explicit maintenance plan for after the programme",
    ],
    areas: ["Whole body", "Metabolic health", "Nutrition", "Long-term maintenance"],
    results:
      "Outcomes vary considerably with the starting point, the plan and how well it fits your life. A steady, sustainable rate of loss is the goal, reviewed at each follow-up. Anyone quoting you a guaranteed number of kilos in a fixed number of weeks is guessing.",
    suitFor:
      "Appropriate for people whose weight is affecting their health and who want a medically supervised approach. Medication is not suitable for everyone — pregnancy, breastfeeding, certain thyroid and pancreatic histories and some medication combinations rule it out, which the assessment establishes before anything is prescribed.",
    aftercare: [
      "GLP-1 medications commonly cause nausea, reflux or constipation, particularly in the first weeks and after each dose increase.",
      "Report severe abdominal pain, persistent vomiting or signs of dehydration to the clinic promptly.",
      "Protein intake and resistance training matter — losing weight rapidly without them costs you muscle.",
      "Attend the scheduled reviews; dose changes and blood monitoring depend on them.",
    ],
    faqs: [
      {
        q: "Can I just get a prescription for the injections?",
        a: "No. These are prescription-only medicines with defined eligibility criteria and real side effects. They require a consultation, blood tests and ongoing monitoring, and a doctor here will decline if you do not meet the criteria.",
      },
      {
        q: "What happens when I stop the medication?",
        a: "Weight regain is common if nothing else has changed — which is exactly why the programme covers nutrition, activity and a maintenance plan from the start rather than at the end.",
      },
      {
        q: "How quickly will I lose weight?",
        a: "A steady, sustainable rate is the target, and it varies with your starting point and plan. Faster is not better: rapid loss without adequate protein and resistance training costs muscle as well as fat.",
      },
      {
        q: "Are the side effects manageable?",
        a: "For most people, yes. Nausea and digestive effects are common early on and after each dose increase, and usually settle. Titrating slowly with monitoring is how that is managed, and the dose can be held or reduced.",
      },
    ],
    related: ["iv-revitalife", "mesotherapy", "hydrafacial"],
  },

  "prp-hair-restoration": {
    slug: "prp-hair-restoration",
    name: "PRP Hair Restoration",
    category: "Hair",
    hook: "Noticing more hair in the brush than on your head?",
    tagline: "Your own platelets, used to support thicker-looking hair",
    helpsWith: ["Hair thinning", "Early hair loss", "Weak, fine hair"],
    time: "45–60 minutes including preparation",
    downtime: "Minimal — the scalp can feel tender for a day",
    what:
      "PRP (Platelet-Rich Plasma) hair restoration uses a small sample of your own blood, spun to concentrate the platelets, which is then injected into the scalp to support the hair follicles' natural growth cycle.",
    how:
      "A small blood sample is taken and processed in a centrifuge to separate the platelet-rich plasma. The PRP is then injected into thinning areas of the scalp with very fine needles.",
    benefits: [
      "Uses your body's own platelets — no foreign substances",
      "Supports follicles in thinning areas",
      "Quick sessions with minimal disruption",
      "Can be combined with other hair support plans",
    ],
    areas: ["Scalp — crown, hairline, thinning patches"],
    results:
      "A course of sessions spaced about 4 weeks apart is typical; changes in shedding and hair quality build gradually over months.",
    suitFor:
      "Adults with early thinning or diffuse hair loss who still have active follicles. Suitability and realistic expectations are confirmed at a doctor consultation.",
    aftercare: [
      "Avoid washing the scalp for the rest of the day",
      "Skip intense exercise, saunas, and sun on the scalp for 24–48 hours",
      "Avoid harsh hair products and colouring for a few days",
    ],
    faqs: [
      {
        q: "Does PRP regrow hair on a bald scalp?",
        a: "PRP works best where follicles are still active — it supports thinning hair rather than restoring long-bald areas. The doctor will assess honestly at consultation.",
      },
      {
        q: "Does it hurt?",
        a: "Most people describe pressure and a brief sting as the plasma goes in. Topical numbing is available if you would prefer it, and the injections themselves take only a few minutes.",
      },
      {
        q: "How many sessions will I need?",
        a: "A course of four sessions about four weeks apart is the usual starting point, with maintenance discussed afterwards. How many you actually need depends on how your scalp responds, which is reviewed as you go rather than sold upfront.",
      },
    ],
    related: ["hair-mesotherapy", "mesotherapy", "iv-revitalife"],
  },

  "hair-mesotherapy": {
    slug: "hair-mesotherapy",
    name: "Hair Mesotherapy",
    category: "Hair",
    hook: "Want to feed your scalp what thinning hair is missing?",
    tagline: "Vitamin micro-injections to nourish the scalp and follicles",
    helpsWith: ["Hair thinning", "Dry, flaky scalp", "Weak or brittle hair"],
    time: "20–30 minutes",
    downtime: "Minimal — light redness on the scalp for a few hours",
    what:
      "Hair mesotherapy delivers a tailored blend of vitamins, minerals, amino acids, and hyaluronic acid into the scalp through fine micro-injections, nourishing the follicles' environment.",
    how:
      "After a scalp assessment, a customised nutrient cocktail is applied through a series of shallow micro-injections across the thinning areas.",
    benefits: [
      "Customised blend for your scalp's needs",
      "Targets the follicle environment directly",
      "Quick, low-downtime sessions",
      "Pairs well with PRP in a combined plan",
    ],
    areas: ["Scalp"],
    results:
      "Typically a course of sessions 1–2 weeks apart at first, then spaced out; improvements in shedding and hair feel build gradually.",
    suitFor:
      "Those with early thinning, shedding, or a scalp that needs support — assessed by the doctor, who may combine it with PRP.",
    aftercare: [
      "Avoid washing the scalp until the next day",
      "Skip heat styling, saunas, and heavy exercise for 24 hours",
      "Be gentle with brushing over the treated areas for a day or two",
    ],
    faqs: [
      {
        q: "How is this different from PRP?",
        a: "PRP uses your own concentrated platelets; mesotherapy delivers a vitamin and nutrient blend. They target the same goal differently and are often combined.",
      },
      {
        q: "Does it hurt?",
        a: "The injections are shallow and the needles very fine, so most people describe brief pinpricks rather than pain. Numbing cream is available, and a session takes twenty to thirty minutes.",
      },
      {
        q: "When do results show?",
        a: "Hair cycles are slow. Scalp comfort often improves within the first few sessions, while any change in shedding or thickness is judged over three to six months rather than weeks.",
      },
    ],
    related: ["prp-hair-restoration", "mesotherapy", "iv-revitalife"],
  },
};

/**
 * "Browse by what's bothering you" — the plain-language route in for people who
 * do not know the treatment names. Each `slugs` entry must exist in TREATMENTS.
 */
export const CONCERNS: Concern[] = [
  { name: "Fine lines & wrinkles", slugs: ["botox", "profhilo", "jalupro", "rf-microneedling"] },
  { name: "Sagging or loose skin", slugs: ["profhilo", "rf-microneedling", "fillers"] },
  { name: "Dull, tired skin", slugs: ["hydrafacial", "mesotherapy", "profhilo", "iv-revitalife"] },
  { name: "Acne & congestion", slugs: ["hydrafacial", "mesotherapy", "rf-microneedling"] },
  { name: "Acne scars & texture", slugs: ["rf-microneedling", "mesotherapy", "hydrafacial"] },
  { name: "Lost volume & definition", slugs: ["fillers", "profhilo", "botox"] },
  { name: "Under-eye concerns", slugs: ["jalupro", "fillers", "mesotherapy"] },
  { name: "Unwanted hair", slugs: ["laser-hair-removal"] },
  {
    name: "Hair thinning",
    slugs: [
      "prp-hair-restoration",
      "hair-mesotherapy",
      "mesotherapy",
      "iv-revitalife",
    ],
  },
  { name: "Low energy", slugs: ["iv-revitalife", "weight-loss"] },
  { name: "Weight that won't shift", slugs: ["weight-loss", "iv-revitalife"] },
];

import { TREATMENT_PRICING } from "./pricing";
import { whatsappHref } from "./whatsapp";

if (process.env.NODE_ENV !== "production") {
  // A price keyed to a slug that does not exist here would never be displayed.
  for (const slug of Object.keys(TREATMENT_PRICING)) {
    if (!Object.prototype.hasOwnProperty.call(TREATMENTS, slug)) {
      console.error(
        `TREATMENT_PRICING["${slug}"] does not match any treatment slug — ` +
          `check lib/pricing.ts, or those prices will never show.`,
      );
    }
  }
}

/** Catalogue order, as authored above — used by grids, the switcher and the sitemap. */
export const TREATMENT_LIST: Treatment[] = Object.values(TREATMENTS);

export const TREATMENT_SLUGS: string[] = TREATMENT_LIST.map((t) => t.slug);

/** Resolve a slug from the URL. Returns undefined for anything unknown. */
export function getTreatment(slug: string): Treatment | undefined {
  return Object.prototype.hasOwnProperty.call(TREATMENTS, slug)
    ? TREATMENTS[slug]
    : undefined;
}

/** "None" out of "None — small raised bumps settle within a few hours". */
export function shortDowntime(treatment: Treatment): string {
  return treatment.downtime.split("\u2014")[0].trim();
}

/** The hub card's "Helps with …" clause. */
export function helpsLine(treatment: Treatment): string {
  return treatment.helpsWith.slice(0, 3).join(", ").toLowerCase();
}

/** The detail page's "GOOD FOR" stat. */
export function goodFor(treatment: Treatment): string {
  return treatment.helpsWith.slice(0, 2).join(", ");
}

export function treatmentHref(slug: string): string {
  return `/aesthetics/${slug}`;
}

/**
 * Booking route, carrying the treatment name so the enquiry can be attributed.
 * The booking flow itself is unchanged — the parameter is additive.
 */
export function bookHref(treatmentName?: string): string {
  return treatmentName
    ? `/appointments/book?treatment=${encodeURIComponent(treatmentName)}`
    : "/appointments/book";
}

/**
 * WhatsApp deep link for a treatment.
 *
 * Delegates to lib/whatsapp so every message across the site carries the same
 * "sent from the website" line and reception can spot a web enquiry.
 */
export function waHref(topic?: string, slug?: string): string {
  return whatsappHref({
    topic,
    path: slug ? treatmentHref(slug) : "/aesthetics",
  });
}
