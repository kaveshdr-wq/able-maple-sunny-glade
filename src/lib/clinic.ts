export const DOCTOR = {
  fullName: "Dr Kavesh Patmanathan",
  shortName: "Dr Kavesh",
  mmcNo: "79582",
  qualification: "MD (Russian National Research Medical University), June 2015",
  registrationDate: "25 Oct 2018",
  place: "Kuala Lumpur",
  address: "No. 1 Lorong Awan Jawa, Taman Yarl, 58200 Kuala Lumpur",
  specialty: "General practice",
  meetingLink: "https://meet.google.com/hjq-rejo-ubj",
  visitMinutes: 30,
} as const;

export const DAYS = [
  { i: 0, en: "Sunday", ms: "Ahad", short: "Sun" },
  { i: 1, en: "Monday", ms: "Isnin", short: "Mon" },
  { i: 2, en: "Tuesday", ms: "Selasa", short: "Tue" },
  { i: 3, en: "Wednesday", ms: "Rabu", short: "Wed" },
  { i: 4, en: "Thursday", ms: "Khamis", short: "Thu" },
  { i: 5, en: "Friday", ms: "Jumaat", short: "Fri" },
  { i: 6, en: "Saturday", ms: "Sabtu", short: "Sat" },
] as const;

export const RED_FLAGS = [
  { id: "chest", en: "Chest pain or pressure", ms: "Sakit atau tekanan di dada" },
  { id: "breath", en: "Severe shortness of breath", ms: "Sesak nafas teruk" },
  { id: "stroke", en: "Face droop, arm weakness, or speech difficulty", ms: "Muka tergantung, kelemahan lengan, atau susah bercakap" },
  { id: "bleed", en: "Uncontrolled bleeding", ms: "Pendarahan tidak terkawal" },
  { id: "neuro", en: "Sudden confusion, seizure, or loss of consciousness", ms: "Kekeliruan tiba-tiba, sawan, atau hilang kesedaran" },
  { id: "preg", en: "Heavy bleeding in pregnancy", ms: "Pendarahan banyak semasa hamil" },
] as const;

export const MS_MEDICAL_TERMS: Record<string, string> = {
  demam: "fever",
  "sakit kepala": "headache",
  batuk: "cough",
  "kencing manis": "diabetes mellitus",
  "darah tinggi": "hypertension",
  "tekanan darah tinggi": "hypertension",
  "sakit perut": "abdominal pain",
  "cirit-birit": "diarrhea",
  sembelit: "constipation",
  asma: "asthma",
  denggi: "dengue",
  "demam denggi": "dengue fever",
  strok: "stroke",
  "angin ahmar": "stroke",
  "serangan jantung": "myocardial infarction",
  "selsema": "common cold",
  "alahan": "allergy",
  "sakit sendi": "arthralgia",
  "jangkitan saluran kencing": "urinary tract infection",
  "kolesterol": "hyperlipidemia",
  "asma bronkial": "bronchial asthma",
  "sakit belakang": "low back pain",
  "migrain": "migraine",
  "anemia": "anaemia",
  "tiroid": "thyroid",
  "gout": "gout",
  "penyakit jantung": "heart disease",
};

export function expandMalayQuery(query: string) {
  if (!query.trim()) return query;
  const lower = query.toLowerCase().trim();
  const keys = Object.keys(MS_MEDICAL_TERMS).sort((a, b) => b.length - a.length);
  for (const ms of keys) {
    if (lower === ms) return MS_MEDICAL_TERMS[ms];
    if (lower.includes(ms)) return lower.replace(ms, MS_MEDICAL_TERMS[ms]);
  }
  const mapped = lower.split(/\s+/).map((w) => MS_MEDICAL_TERMS[w] || w).join(" ");
  return mapped !== lower ? mapped : query;
}

export type HubTopic =
  | "water"
  | "bmi"
  | "dengue"
  | "fasting"
  | "microbiome"
  | "nutrition"
  | "guidelines"
  | "research";

export const HUB_TOPICS: { id: HubTopic; yt?: string }[] = [
  { id: "water", yt: "fSRxZXbQVxA" },
  { id: "bmi" },
  { id: "dengue" },
  { id: "fasting" },
  { id: "microbiome", yt: "dA_LdHNcXYI" },
  { id: "nutrition", yt: "l20tVzngVos" },
  { id: "guidelines" },
  { id: "research" },
];
