/**
 * Blog articles. To add an article, append an object to `posts`.
 * Body blocks: { h: "Heading" } | { p: "Paragraph" } | { ul: ["item", ...] }
 *
 * IMPORTANT: These are sample educational articles. Each article must be clinically reviewed
 * and approved by Dr Narainsamy before publication (then set `reviewed: true`).
 */

export const categoryList = [
  "General Health", "Men's Health", "Women's Health", "Mental Health", "Preventive Healthcare", "Family Health", "Healthy Living",
] as const;

export type Category = (typeof categoryList)[number];
export type Block = { h: string } | { p: string } | { ul: string[] };
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  date: string; // ISO
  featured?: boolean;
  reviewed: boolean;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "when-to-see-a-gp",
    title: "When Should You See Your GP?",
    excerpt: "Your general practitioner is usually the best first stop for health concerns. Here's when to book a visit — and when to seek emergency care instead.",
    category: "General Health",
    date: "2026-11-24",
    featured: true,
    reviewed: false,
    body: [
      { p: "A general practitioner (GP) is trained to assess a wide range of health concerns in people of all ages. For most non-emergency problems, your GP is the right place to start: they can examine you, explain what is happening, treat you where appropriate and refer you to a specialist if needed." },
      { h: "Common reasons to see your GP" },
      { ul: [
        "Symptoms that are not improving after a few days, such as a cough, fever, sore throat or stomach upset",
        "New or unexplained symptoms, such as ongoing tiredness, weight changes or pain",
        "Review of a long-term condition such as high blood pressure, diabetes or asthma",
        "Health screening, vaccinations and preventive check-ups",
        "Questions about your medication",
        "Medical certificates and documentation",
      ] },
      { h: "When to go to an emergency unit" },
      { p: "Some symptoms need urgent emergency care. Call 10177 or 112, or go to your nearest emergency unit, if you or someone else has:" },
      { ul: [
        "Chest pain or pressure, or difficulty breathing",
        "Sudden weakness or numbness of the face, arm or leg, or difficulty speaking",
        "Severe bleeding, a serious injury or loss of consciousness",
        "A seizure, or a severe allergic reaction with swelling of the face or throat",
      ] },
      { h: "Getting the most from your visit" },
      { p: "Write down your symptoms and questions beforehand, bring a list of your current medication, and bring your medical aid card and ID. Do not hesitate to ask the doctor to explain anything you do not understand." },
    ],
  },
  {
    slug: "mens-health-checks",
    title: "Men's Health: Checks Worth Discussing With Your Doctor",
    excerpt: "Many men only see a doctor when something goes wrong. A few routine conversations and checks can help you stay ahead of common health risks.",
    category: "Men's Health",
    date: "2026-11-20",
    reviewed: false,
    body: [
      { p: "Men are often less likely than women to visit a doctor for routine care. Yet many common conditions — such as high blood pressure, high cholesterol and type 2 diabetes — can develop for years without obvious symptoms." },
      { h: "Topics to raise with your GP" },
      { ul: [
        "Blood pressure, which is quick and painless to check",
        "Blood sugar and cholesterol, depending on your age and risk factors",
        "Prostate health — discuss whether screening is appropriate for you",
        "Weight, physical activity, alcohol use and smoking",
        "Stress, sleep and mood",
      ] },
      { h: "Why it matters" },
      { p: "Finding a risk factor early gives you more options to manage it. Your doctor will recommend checks based on your age, family history and lifestyle — not every test is right for everyone." },
    ],
  },
  {
    slug: "womens-health-screening",
    title: "Women's Health: Understanding Routine Screening",
    excerpt: "From cervical screening to breast awareness and blood pressure checks — an overview of the screening conversations women can have with their GP.",
    category: "Women's Health",
    date: "2026-11-16",
    reviewed: false,
    body: [
      { p: "Women's health needs change through different stages of life. Routine screening can help identify certain conditions early, when they are often easier to manage." },
      { h: "Screening to discuss with your doctor" },
      { ul: [
        "Cervical screening (Pap smear), at intervals your doctor recommends",
        "Breast awareness, and whether mammography is appropriate for you",
        "Blood pressure, blood sugar and cholesterol checks",
        "Bone health, particularly after menopause",
        "Contraception and family planning",
      ] },
      { h: "Be breast aware" },
      { p: "Get to know how your breasts normally look and feel, and see your doctor promptly if you notice a lump, skin changes, nipple discharge or any other change." },
    ],
  },
  {
    slug: "looking-after-your-mental-health",
    title: "Looking After Your Mental Health",
    excerpt: "Stress, anxiety and low mood are common — and help is available. How to recognise when to reach out, and how your GP can support you.",
    category: "Mental Health",
    date: "2026-11-12",
    reviewed: false,
    body: [
      { p: "Mental health is as important as physical health. Everyone has difficult periods, but when feelings of stress, worry or sadness persist and start affecting daily life, it is worth speaking to someone." },
      { h: "Signs it may be time to seek help" },
      { ul: [
        "Feeling low, anxious or irritable most days for more than two weeks",
        "Changes in sleep or appetite",
        "Losing interest in things you usually enjoy",
        "Difficulty concentrating or coping at work or home",
        "Using alcohol or other substances to cope",
      ] },
      { h: "How your GP can help" },
      { p: "Your GP can talk through what you are experiencing, check for physical causes, discuss treatment options and refer you to a psychologist, psychiatrist or support service where appropriate." },
      { h: "If you are in crisis" },
      { p: "If you are thinking about harming yourself, please reach out now: call the SADAG helpline on 0800 567 567, or go to your nearest emergency unit." },
    ],
  },
  {
    slug: "why-get-a-flu-vaccine",
    title: "Why Consider a Flu Vaccine Every Year?",
    excerpt: "Flu viruses change from season to season. Here's who benefits most from the annual flu vaccine and what to expect.",
    category: "Preventive Healthcare",
    date: "2026-11-08",
    reviewed: false,
    body: [
      { p: "Influenza (flu) is more than a bad cold. For some people it can lead to serious complications such as pneumonia. Because flu viruses change, a new vaccine is developed for each season." },
      { h: "Who should especially consider vaccination?" },
      { ul: [
        "People aged 65 and older",
        "Pregnant women",
        "People with chronic conditions such as diabetes, heart or lung disease",
        "Healthcare workers and people caring for vulnerable family members",
      ] },
      { h: "What to expect" },
      { p: "The vaccine is given as an injection. Mild side effects such as a sore arm or slight fever for a day or two are common. Speak to your doctor if you have had a reaction to a vaccine before." },
    ],
  },
  {
    slug: "managing-chronic-conditions-as-a-family",
    title: "Supporting a Family Member With a Chronic Condition",
    excerpt: "Chronic conditions affect the whole household. Practical ways families can support a loved one — and look after themselves too.",
    category: "Family Health",
    date: "2026-11-04",
    reviewed: false,
    body: [
      { p: "Conditions such as diabetes, high blood pressure and asthma need ongoing care. Family support can make a real difference to how well someone manages their health day to day." },
      { h: "Ways to help" },
      { ul: [
        "Learn about the condition together, with information from their doctor",
        "Help keep track of appointments and repeat medication",
        "Share healthy meals and activity as a household",
        "Encourage regular check-ups rather than waiting for problems",
      ] },
      { h: "Look after yourself too" },
      { p: "Caring for someone can be tiring. Make time for your own health, and speak to your GP if you are feeling overwhelmed." },
    ],
  },
  {
    slug: "small-steps-healthier-lifestyle",
    title: "Small Steps Towards a Healthier Lifestyle",
    excerpt: "You do not need a complete overhaul to improve your health. Simple, sustainable changes add up over time.",
    category: "Healthy Living",
    date: "2026-10-30",
    reviewed: false,
    body: [
      { p: "Big lifestyle changes can be hard to keep up. Small, realistic steps are often more sustainable — and they add up." },
      { h: "Ideas to get started" },
      { ul: [
        "Add a vegetable or fruit to each meal",
        "Swap sugary drinks for water",
        "Walk for 10 minutes after a meal",
        "Aim for a regular sleep routine",
        "Cut down on smoking and alcohol, and ask for help to stop",
      ] },
      { p: "If you have a medical condition or are starting a new exercise programme, check with your doctor first." },
    ],
  },
];

export const categories: string[] = categoryList.filter((c) => posts.some((p) => p.category === c));

export const sortedPosts = () => [...posts].sort((a, b) => b.date.localeCompare(a.date));

export function readingTime(post: Post) {
  const words = post.body
    .map((b) => ("p" in b ? b.p : "h" in b ? b.h : b.ul.join(" ")))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" });
