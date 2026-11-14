"use client";
import { useEffect, useState } from "react";

type Inquiry = { id: string; name: string; company: string | null; email: string | null; wechat: string | null; type: string | null; message: string; handled: boolean; created_at: string };

const TYPE_LABELS: Record<string, string> = { title: "主赞助商", track: "赛道合作方", ecosystem: "生态合作伙伴", media: "媒体 & 内容", mentor: "导师 / 评委", community: "加入社群", other: "其他" };
const time = (iso: string) => new Date(iso).toLocaleString("zh-CN", { timeZone: "Asia/Shanghai", hour12: false });

export default function InquiriesPanel({ password }: { password: string }) {
  const [list, setList] = useState<Inquiry[] | null>(null);
  const [showHandled, setShowHandled] = useState(false);

  useEffect(() => {
    fetch("/api/admin/inquiries", { headers: { "x-admin-password": password } }).then((r) => r.json()).then(setList).catch(() => setList([]));
  }, [password]);

  async function toggle(i: Inquiry) {
    const res = await fetch("/api/admin/inquiries", { method: "POST", headers: { "x-admin-password": password, "Content-Type": "application/json" }, body: JSON.stringify({ id: i.id, handled: !i.handled }) });
    if (res.ok) setList((l) => l && l.map((x) => (x.id === i.id ? { ...x, handled: !x.handled } : x)));
  }

  if (!list) return <p className="text-sm text-gray-400">加载中…</p>;
  const pending = list.filter((i) => !i.handled);
  const shown = showHandled ? list : pending;

  return (
    <div className="space-y-5 max-w-4xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-black text-2xl text-[#0f0e2a]">合作留言</h1>
          <p className="text-sm text-gray-500 mt-1">来自「合作」页面的表单 · 待处理 <span className="font-bold text-orange-600">{pending.length}</span> · 共 {list.length}</p>
        </div>
        <label className="flex items-center gap-2 text-sm text-gray-500 cursor-pointer">
          <input type="checkbox" className="accent-indigo-500" checked={showHandled} onChange={(e) => setShowHandled(e.target.checked)} />显示已处理
        </label>
      </div>
      {shown.length === 0 && <p className="text-sm text-gray-400 py-10 text-center">{list.length ? "没有待处理的留言" : "还没有留言"}</p>}
      {shown.map((i) => (
        <div key={i.id} className={`rounded-2xl border p-5 ${i.handled ? "bg-gray-50 border-gray-100 opacity-70" : "bg-white border-indigo-100"}`}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-black text-[#0f0e2a]">{i.name}{i.company && <span className="ml-2 text-sm font-semibold text-gray-500">{i.company}</span>}</p>
              <p className="text-xs text-gray-500 mt-1 space-x-3">
                {i.type && <span className="rounded-full bg-indigo-50 px-2 py-0.5 font-semibold text-indigo-600">{TYPE_LABELS[i.type] ?? i.type}</span>}
                {i.email && <a href={`mailto:${i.email}`} className="text-indigo-600">{i.email}</a>}
                {i.wechat && <span>微信 <b className="text-gray-700">{i.wechat}</b></span>}
                <span>{time(i.created_at)}</span>
              </p>
            </div>
            <button onClick={() => toggle(i)} className={`rounded-full px-4 py-1.5 text-xs font-bold ${i.handled ? "border border-gray-200 text-gray-500" : "bg-emerald-500 text-white"}`}>
              {i.handled ? "标记为未处理" : "标记已处理"}
            </button>
          </div>
          <p className="mt-3 text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{i.message}</p>
        </div>
      ))}
    </div>
  );
}
