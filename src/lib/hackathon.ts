export const IDENTITIES = [
  { value: "middle_school", zh: "初中生", en: "Middle school student", student: true },
  { value: "high_school", zh: "高中生", en: "High school student", student: true },
  { value: "undergrad", zh: "本科生", en: "Undergraduate", student: true },
  { value: "master", zh: "研究生", en: "Master's student", student: true },
  { value: "phd", zh: "博士生", en: "PhD student", student: true },
  { value: "gap_year", zh: "Gap Year", en: "Gap year", student: false },
  { value: "founder", zh: "青年创业者", en: "Young founder", student: false },
  { value: "professional", zh: "在职青年", en: "Young professional", student: false },
  { value: "other", zh: "其他", en: "Other", student: false },
] as const;

export const ROLES = [
  { value: "explorer", name: "EXPLORER", zh: "问题探索者", en: "Problem explorer", desc: { zh: "我擅长观察真实世界、理解用户，并找到真正值得解决的问题。", en: "I observe the real world, understand users, and find problems worth solving." } },
  { value: "builder", name: "BUILDER", zh: "原型建造者", en: "Prototype builder", desc: { zh: "我喜欢动手，把想法变成能运行、能互动、能被体验的作品。", en: "I love making things — turning ideas into something that runs and can be experienced." } },
  { value: "storyteller", name: "STORYTELLER", zh: "价值表达者", en: "Value storyteller", desc: { zh: "我擅长设计体验、展示作品，并让别人快速理解它的价值。", en: "I design experiences, present the work, and make its value click for others." } },
] as const;

export const CREWS = [
  { value: "solo", name: "SOLO", zh: "单人登陆", en: "Solo", desc: { zh: "我一个人报名，希望匹配两位队友。", en: "Signing up alone — I'd like to be matched with two teammates." } },
  { value: "duo", name: "DUO", zh: "双人编队", en: "Duo", desc: { zh: "我们已经有两个人，还缺一位。", en: "We're two, looking for one more." } },
  { value: "full", name: "FULL CREW", zh: "完整战队", en: "Full crew", desc: { zh: "我们已经是完整的三人团队。", en: "We're already a full team of three." } },
] as const;

export const GOALS = [
  { value: "first_product", zh: "做出第一个真正可以运行的作品", en: "Build my first working product" },
  { value: "teammates", zh: "找到两位能力互补的队友", en: "Find two complementary teammates" },
  { value: "vibe_coding", zh: "学会使用 Vibe Coding 和 AI Agent", en: "Learn vibe coding and AI agents" },
  { value: "hardware", zh: "接触机器人和真实硬件", en: "Get hands-on with robots and real hardware" },
  { value: "real_problems", zh: "挑战企业发布的真实问题", en: "Tackle real problems from companies" },
  { value: "feedback", zh: "获得企业导师和评委反馈", en: "Get feedback from mentors and judges" },
  { value: "demo_day", zh: "站上 Demo Day", en: "Present at Demo Day" },
  { value: "career", zh: "探索实习或 Offer 机会", en: "Explore internships or job offers" },
  { value: "network", zh: "认识来自不同学校和城市的 Creator", en: "Meet creators from other schools and cities" },
  { value: "incubate", zh: "将项目继续孵化和落地", en: "Keep incubating the project afterwards" },
  { value: "stretch", zh: "做一件以前觉得自己做不到的事", en: "Do something I didn't think I could" },
  { value: "other", zh: "其他", en: "Other" },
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

export const ATTENDANCE = [
  { value: "full", zh: "全程线下", en: "On-site, all 3 days", desc: { zh: "1 月 19–21 日三天都在上海现场", en: "In Shanghai for all of Jan 19–21" } },
  { value: "partial", zh: "部分时间线下", en: "On-site, part-time", desc: { zh: "只能到场其中一部分时间", en: "Can only be there for part of it" } },
  { value: "remote", zh: "线上远程", en: "Remote", desc: { zh: "不能到现场，线上和队友协作", en: "Can't be there — collaborating online" } },
] as const;

// Shown only on the submission form (after kickoff) and in judging exports.
export const TRACKS = [
  { value: "hardware", zh: "硬件", en: "Hardware", folder: "01-硬件 Hardware", color: "#6366f1" },
  { value: "future_space", zh: "未来空间", en: "Future Space", folder: "02-未来空间 Future Space", color: "#8b5cf6" },
  { value: "healthcare", zh: "生物医疗", en: "Healthcare", folder: "03-生物医疗 Healthcare", color: "#10b981" },
] as const;

export const MAX_TEAM_SIZE = 3;
export const MIN_ONSITE = 2;
export const MAX_GOALS = 3;
export const ORGANIZER_WECHAT = { name: "Xianyi", id: "xianyidtc" };
// Official account article whose sign-up link admits people to the participant WeChat group.
export const GROUP_SIGNUP_URL = "https://mp.weixin.qq.com/s/WxEaQNDw46m_Bn9Y8ZgfzQ";

export const EVENT_START = new Date("2027-01-19T00:00:00+08:00");
export const TEAM_LOCK = new Date("2027-01-21T12:00:00+08:00");
export const SUBMISSION_DEADLINE = new Date("2027-01-21T12:00:00+08:00");

export function isStudent(identity: string) {
  return IDENTITIES.some((i) => i.value === identity && i.student);
}

// Extra submission files (video, slides, docs, code). Stored under files/{teamId}/ in the private bucket.
export const ATTACHMENT_KINDS = [
  { value: "video", zh: "视频", en: "Video", exts: ["mp4", "mov", "m4v", "webm"], maxMB: 500 },
  { value: "doc", zh: "文档 / 演示文稿", en: "Docs & slides", exts: ["pdf", "ppt", "pptx", "key", "doc", "docx", "xls", "xlsx", "txt", "md"], maxMB: 50 },
  { value: "code", zh: "代码 / 压缩包", en: "Code & archives", exts: ["zip", "rar", "7z", "tar", "gz", "tgz"], maxMB: 50 },
] as const;
export const MAX_ATTACHMENTS = 10;

const MIME_BY_EXT: Record<string, string> = {
  mp4: "video/mp4", mov: "video/quicktime", m4v: "video/x-m4v", webm: "video/webm",
  pdf: "application/pdf", ppt: "application/vnd.ms-powerpoint", pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  key: "application/vnd.apple.keynote", doc: "application/msword", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", txt: "text/plain", md: "text/markdown",
  zip: "application/zip", rar: "application/vnd.rar", "7z": "application/x-7z-compressed", tar: "application/x-tar", gz: "application/gzip", tgz: "application/gzip",
};

export function attachmentKind(fileName: string) {
  const ext = fileName.split(".").pop()?.toLowerCase() ?? "";
  const kind = ATTACHMENT_KINDS.find((k) => (k.exts as readonly string[]).includes(ext));
  return kind ? { ...kind, ext, mime: MIME_BY_EXT[ext] ?? "application/octet-stream" } : null;
}
