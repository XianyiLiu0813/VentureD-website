#!/usr/bin/env node
// Content check for venturedhackathon.com — run after every content change, before AND after deploying.
//
//   npm run verify                          # checks source + the live site
//   npm run verify -- http://localhost:3000 # checks source + a local server
//
// When an event fact changes (dates, organizers, prizes…), update FACTS below FIRST, then change the
// site, then run this. FACTS is the single checklist of what the public pages must and must not say.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const FACTS = {
  // Text that must never appear anywhere in the site source or on any page.
  forbidden: [
    { re: /HKUST|港科大/, why: "不得使用学校缩写（品牌规范）" },
    { re: /香港科技大学(?!上海产教融合中心|百万奖金创业大赛)/, why: "「香港科技大学」只能以中心全称或奖项全称出现（联合主办是上海产教融合中心，不是大学）" },
    { re: /Hong Kong University of Science and Technology(?! Shanghai Center| Million-Dollar)/, why: "英文校名只能以中心全称或奖项全称出现" },
    { re: /上海交通大学计算机学院|SJTU|欧美同学会|NUS Enterprise|新加坡国立大学创新创业中心/, why: "旧的联合主办方" },
    { re: /12 月 2[5-7]|Dec 2[5-7]|2026-12-2[5-7]|Shanghai 2026|上海 2026|Dec 2026/, why: "旧活动日期（已改为 2027.01.19–21）" },
    { re: /开放赛道|Open Track/, why: "旧赛道名" },
    { re: /特色营/, why: "已取消的未来空间奖项" },
    { re: /lzs_andy/, why: "旧联系人（已换成 Xianyi）" },
    { re: /人形机器人/, why: "保密要求：公开页面不写人形机器人" },
    { re: /活动IP矩阵|连接下一代科技人才/, why: "保密要求：不公开商业框架" },
  ],
  // Values that must be set in source.
  source: [
    { file: "src/lib/hackathon.ts", has: 'EVENT_START = new Date("2027-01-19T00:00:00+08:00")', what: "作品提交开放时间 1/19" },
    { file: "src/lib/hackathon.ts", has: 'TEAM_LOCK = new Date("2027-01-21T12:00:00+08:00")', what: "组队锁定 1/21 12:00" },
    { file: "src/lib/hackathon.ts", has: 'SUBMISSION_DEADLINE = new Date("2027-01-21T12:00:00+08:00")', what: "提交截止 1/21 12:00" },
    { file: "src/lib/hackathon.ts", has: 'id: "xianyidtc"', what: "联系人微信 xianyidtc" },
    { file: "src/lib/hackathon.ts", has: "mp.weixin.qq.com/s/WxEaQNDw46m_Bn9Y8ZgfzQ", what: "进群公众号文章链接" },
  ],
  // Text each live page must show (Chinese, the default language).
  pages: {
    "/": ["2027 年 1 月 19–21 日", "香港科技大学上海产教融合中心", "Agent for the Real World"],
    "/events": ["1 月 19–21 日", "香港科技大学上海产教融合中心"],
    "/events/shanghai-2026": [
      "2027 年 1 月 19–21 日", "Agent for the Real World", "香港科技大学上海产教融合中心",
      "TiDB", "影目科技", "德适科技", "智诊科技", "INMO Future",
      "¥25,000", "¥15,000", "¥10,000", "¥5,000", "INMO Future AR 眼镜", "INMO Go3 AI 眼镜",
      "漕河泾新兴技术开发区", "杭州全球青年人才中心上海分中心", "杭州荣晟文化科技有限公司",
    ],
    "/events/shanghai-2026/register": ["2027 年 1 月 19–21 日", "修改报名信息"],
    "/events/shanghai-2026/teammates": ["预组队", "最终参赛队伍以活动现场提交的名单为准"],
    "/events/shanghai-2026/team": ["预组队"],
    "/events/shanghai-2026/submit": [],
    "/events/shanghai-2026/projects": [],
    "/events/shanghai-2027": [],
    "/events/hangzhou-2026": [],
    "/about": [],
    "/impact": [],
    "/contact": [],
    "/privacy": [],
  },
  // Phrases that must appear an exact number of times on a page.
  counts: [{ page: "/events/shanghai-2026", text: "复赛直通车名额 × 1", n: 3, what: "三个赛道都写直通车名额" }],
};

const base = (process.argv[2] ?? "https://venturedhackathon.com").replace(/\/$/, "");
const root = new URL("..", import.meta.url).pathname;
let failures = 0;
const ok = (msg) => console.log(`  ✓ ${msg}`);
const bad = (msg) => { failures++; console.log(`  ✗ ${msg}`); };

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|mjs|js)$/.test(name) ? [p] : [];
  });
}

console.log("\n1) 源代码（含英文版文案）");
const files = walk(join(root, "src"));
let sourceHits = 0;
for (const f of files) {
  readFileSync(f, "utf8").split("\n").forEach((line, i) => {
    for (const rule of FACTS.forbidden) {
      const m = line.match(rule.re);
      if (m) { sourceHits++; bad(`${f.replace(root, "")}:${i + 1} 出现「${m[0]}」— ${rule.why}`); }
    }
  });
}
if (!sourceHits) ok(`${files.length} 个文件没有违禁或过期文案`);
for (const s of FACTS.source) {
  readFileSync(join(root, s.file), "utf8").includes(s.has) ? ok(s.what) : bad(`${s.what}：${s.file} 里找不到 ${s.has}`);
}

console.log(`\n2) 页面（${base}）`);
for (const [path, required] of Object.entries(FACTS.pages)) {
  let html = "";
  try {
    const res = await fetch(base + path, { redirect: "follow" });
    if (!res.ok) { bad(`${path} 返回 ${res.status}`); continue; }
    html = await res.text();
  } catch (e) {
    bad(`${path} 打不开：${e.message}`);
    continue;
  }
  const missing = required.filter((s) => !html.includes(s));
  const hits = FACTS.forbidden.flatMap((r) => { const m = html.match(r.re); return m ? [`「${m[0]}」(${r.why})`] : []; });
  if (missing.length) bad(`${path} 缺少：${missing.join("、")}`);
  if (hits.length) bad(`${path} 出现：${hits.join("；")}`);
  if (!missing.length && !hits.length) ok(`${path}${required.length ? `（${required.length} 项必含信息都在）` : ""}`);
  for (const c of FACTS.counts.filter((c) => c.page === path)) {
    const n = html.split(c.text).length - 1;
    n === c.n ? ok(`${c.what}（${n} 处）`) : bad(`${c.what}：应为 ${c.n} 处，实际 ${n} 处`);
  }
}

// Database switches that must stay off until the event (needs .env.local with Supabase keys).
const envFile = join(root, ".env.local");
if (existsSync(envFile)) {
  console.log("\n3) 数据库开关");
  const env = Object.fromEntries(readFileSync(envFile, "utf8").split("\n").filter((l) => l.includes("=")).map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim()]));
  const headers = { apikey: env.SUPABASE_SECRET_KEY, Authorization: `Bearer ${env.SUPABASE_SECRET_KEY}` };
  const settings = await fetch(`${env.SUPABASE_URL}/rest/v1/settings?select=key,value`, { headers }).then((r) => r.json()).catch(() => null);
  if (!Array.isArray(settings)) bad("读不到 settings 表");
  else {
    const get = (k) => settings.find((s) => s.key === k)?.value;
    const beforeEvent = Date.now() < new Date("2027-01-19T00:00:00+08:00").getTime();
    if (beforeEvent) get("submissions_open") === true ? bad("submissions_open 还开着（测试后忘了关？）") : ok("作品提交提前开放开关：关闭");
    get("gallery_open") === true ? console.log("  ! 作品展示页已公开（gallery_open = true），确认这是有意的") : ok("作品展示页：未公开");
    for (const k of ["submission_deadline", "team_lock_at"]) if (get(k)) console.log(`  ! 后台手动设置了 ${k} = ${get(k)}，会覆盖代码里的默认时间`);
  }
  const bucket = await fetch(`${env.SUPABASE_URL}/storage/v1/bucket/submissions`, { headers }).then((r) => r.json()).catch(() => null);
  bucket?.file_size_limit >= 500 * 1024 * 1024 ? ok("作品文件上限 500MB") : bad(`作品文件上限不是 500MB（现在 ${bucket?.file_size_limit}）`);
}

console.log(failures ? `\n✗ 有 ${failures} 项没通过\n` : "\n✓ 全部通过\n");
process.exit(failures ? 1 : 0);
