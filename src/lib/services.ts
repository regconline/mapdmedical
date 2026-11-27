export type ServiceIconName =
  | "stethoscope" | "heartPulse" | "users" | "baby" | "brain" | "scissors"
  | "scale" | "droplet" | "syringe" | "share" | "fileText" | "shield";

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  points: string[];
  note?: string;
  icon: ServiceIconName;
};

/**
 * Services as advertised by MAPD Medical. Do not add unconfirmed services.
 * Descriptions are general and make no promises about treatment outcomes.
 */
export const services: Service[] = [
  {
    slug: "general-consultations",
    title: "General Medical Consultations",
    short: "Assessment and care for everyday illnesses and health concerns.",
    description:
      "A general consultation is the starting point for most health concerns. The doctor will listen to your symptoms, examine you, explain the findings in plain language and agree on a plan of care with you — including tests or referral where appropriate.",
    points: ["Assessment of new or ongoing symptoms", "Clear explanation of findings and options", "Prescriptions where clinically appropriate", "Follow-up and referral when needed"],
    icon: "stethoscope",
  },
  {
    slug: "acute-and-chronic-conditions",
    title: "Acute & Chronic Condition Management",
    short: "Care for sudden illness and ongoing support for long-term conditions.",
    description:
      "From short-term illnesses such as infections to long-term conditions such as high blood pressure, diabetes or asthma, the practice offers assessment, monitoring and regular review to help you understand and manage your health over time.",
    points: ["Assessment of acute illness", "Regular review of chronic conditions", "Medication review and guidance", "Coordination with other healthcare providers"],
    icon: "heartPulse",
  },
  {
    slug: "male-and-female-health-screening",
    title: "Male & Female Health Screening",
    short: "Age-appropriate health checks and screening for men and women.",
    description:
      "Screening can help identify certain health risks early. The doctor will discuss which checks are appropriate for your age, history and risk factors, and explain your results and any next steps.",
    points: ["Discussion of screening suited to you", "Checks such as blood pressure and other routine measurements", "Results explained clearly", "Referral for further tests if required"],
    note: "Specific screening tests depend on clinical assessment. Please call to ask about a particular test.",
    icon: "users",
  },
  {
    slug: "family-planning",
    title: "Family Planning",
    short: "Confidential advice on contraception and family planning.",
    description:
      "Private, respectful consultations to discuss contraception and family planning options, so you can make an informed choice that suits your health and circumstances.",
    points: ["Confidential consultations", "Information on contraceptive options", "Follow-up and review", "Referral where appropriate"],
    icon: "baby",
  },
  {
    slug: "mental-health",
    title: "Mental Health Screening & Management",
    short: "A supportive space to talk about your emotional wellbeing.",
    description:
      "Mental health is part of overall health. The doctor can screen for common concerns such as stress, anxiety and low mood, discuss management options with you and refer you to psychologists, psychiatrists or other support services where appropriate.",
    points: ["Confidential, non-judgemental consultations", "Screening for common mental health concerns", "Management and follow-up", "Referral to specialist support when needed"],
    note: "If you are in crisis or thinking of harming yourself, call the SADAG helpline on 0800 567 567 or go to your nearest emergency unit.",
    icon: "brain",
  },
  {
    slug: "minor-surgical-procedures",
    title: "Minor Surgical Procedures",
    short: "Selected minor procedures performed in the practice rooms.",
    description:
      "Certain minor procedures can be performed at the practice after assessment. The doctor will explain what is involved, obtain your consent and advise on aftercare. Please call to confirm whether a specific procedure is offered.",
    points: ["Assessment before any procedure", "Clear explanation and informed consent", "Aftercare advice and follow-up", "Referral if a procedure is better done elsewhere"],
    icon: "scissors",
  },
  {
    slug: "weight-management",
    title: "Weight Management",
    short: "Medically guided support for healthy weight goals.",
    description:
      "A medical approach to weight management starts with understanding your overall health. The doctor will assess relevant factors, discuss realistic goals and agree on a plan that may include lifestyle guidance, monitoring and referral to a dietitian.",
    points: ["Health assessment and relevant checks", "Realistic, individual goals", "Regular follow-up", "Referral to a dietitian or other providers where useful"],
    icon: "scale",
  },
  {
    slug: "iv-therapy",
    title: "IV Therapy",
    short: "Intravenous fluids and therapies where clinically appropriate.",
    description:
      "IV (intravenous) therapy is given only after a consultation confirms it is suitable for you. The doctor will explain the reason for the therapy, what it contains and any possible side effects before you decide.",
    points: ["Consultation and assessment first", "Administered in the practice rooms", "Monitoring during treatment", "Advice on aftercare"],
    note: "IV therapy is provided based on clinical need and is not suitable for everyone.",
    icon: "droplet",
  },
  {
    slug: "vaccinations-and-vitamin-boosters",
    title: "Flu Vaccinations & Vitamin Boosters",
    short: "Seasonal flu vaccines and vitamin injections where suitable.",
    description:
      "Seasonal flu vaccination is recommended for many people, especially those at higher risk of complications. The practice also offers vitamin boosters where the doctor considers them appropriate for you.",
    points: ["Seasonal flu vaccination", "Vitamin booster injections where suitable", "Advice on who should be vaccinated", "Please call to confirm vaccine availability"],
    icon: "syringe",
  },
  {
    slug: "specialist-referrals",
    title: "Specialist Referrals",
    short: "Referral to the right specialist when you need further care.",
    description:
      "When your condition needs specialist input, the doctor will explain why, refer you to an appropriate specialist and provide the relevant clinical information — helping your care continue smoothly.",
    points: ["Clinical assessment before referral", "Referral letters with relevant information", "Guidance on next steps", "Continued GP care alongside specialist care"],
    icon: "share",
  },
  {
    slug: "medical-certificates-and-documentation",
    title: "Medical Certificates & Documentation",
    short: "Sick notes, medical reports and other documentation.",
    description:
      "Medical certificates and other documentation are issued after an appropriate consultation, in line with HPCSA guidelines. Please let us know in advance if you need a specific form completed.",
    points: ["Medical certificates (sick notes)", "Medical reports and letters", "Completion of medical forms", "Issued only after a consultation"],
    icon: "fileText",
  },
  {
    slug: "preventive-healthcare",
    title: "Preventive Healthcare",
    short: "Check-ups and advice to help you stay well.",
    description:
      "Preventive care focuses on staying healthy — through regular check-ups, screening, vaccination and practical lifestyle advice — so that potential problems can be identified and addressed early.",
    points: ["Routine health check-ups", "Lifestyle and risk-factor advice", "Vaccination guidance", "Care for every stage of life"],
    icon: "shield",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
