export const IDENTITIES = [
  { value: "student", zh: "高校学生", en: "University Student" },
  { value: "developer", zh: "青年开发者", en: "Young Developer" },
  { value: "founder", zh: "早期创业者", en: "Early-stage Founder" },
] as const;

export const SKILLS = [
  { value: "frontend", zh: "前端", en: "Frontend" },
  { value: "backend", zh: "后端", en: "Backend" },
  { value: "ai", zh: "AI / 算法", en: "AI / ML" },
  { value: "hardware", zh: "硬件 / 嵌入式", en: "Hardware / Embedded" },
  { value: "product", zh: "产品", en: "Product" },
  { value: "design", zh: "设计", en: "Design" },
  { value: "business", zh: "商业 / 运营", en: "Business / Ops" },
  { value: "bio", zh: "医疗 / 生物", en: "Healthcare / Bio" },
  { value: "other", zh: "其他", en: "Other" },
] as const;

export const EVENT_START = new Date("2026-12-25T00:00:00+08:00");
export const SUBMISSION_DEADLINE = new Date("2026-12-27T12:00:00+08:00");
