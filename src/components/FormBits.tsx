import { GOALS as GOAL_OPTIONS, SKILLS as SKILL_OPTIONS } from "@/lib/hackathon";

export function Field({ label, required, hint, children }: { label: string; required?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 mb-2.5">
        <span className="text-sm font-bold text-[#0f0e2a]">
          {label}
          {required && <span className="text-orange-500 ml-0.5">*</span>}
        </span>
        {hint && <span className="text-xs text-gray-400 text-right shrink-0">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

export function Check({ on }: { on: boolean }) {
  return (
    <span className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center text-[10px] text-white shrink-0 ${on ? "bg-indigo-500" : "border border-gray-300 bg-white"}`}>
      {on && "✓"}
    </span>
  );
}

export function ChoiceCard({ active, color, onClick, title, subtitle, desc, compact }: { active: boolean; color: string; onClick: () => void; title: string; subtitle?: string; desc: string; compact?: boolean }) {
  return (
    <button type="button" onClick={onClick}
      className={`relative w-full rounded-2xl border-2 text-left transition-all ${compact ? "px-4 py-3.5" : "px-5 py-4"} ${active ? "bg-white shadow-lg" : "border-gray-100 bg-white hover:border-gray-200"}`}
      style={active ? { borderColor: color, boxShadow: `0 10px 30px ${color}22` } : undefined}>
      <div className="flex items-baseline gap-2 flex-wrap">
        <span className="font-black tracking-[0.08em] text-sm" style={{ color: active ? color : "#0f0e2a" }}>{title}</span>
        {subtitle && <span className="text-xs font-semibold text-gray-400">{subtitle}</span>}
      </div>
      <p className={`text-gray-500 leading-relaxed mt-1 ${compact ? "text-xs" : "text-sm"}`}>{desc}</p>
    </button>
  );
}

export function SkillChips({ value, onToggle, label }: { value: string[]; onToggle: (v: string) => void; label: (s: { zh: string; en: string }) => string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {SKILL_OPTIONS.map((s) => (
        <button type="button" key={s.value} onClick={() => onToggle(s.value)}
          className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${value.includes(s.value) ? "border-indigo-400 bg-indigo-500 text-white" : "border-gray-200 text-gray-600 hover:border-indigo-200"}`}>
          {label(s)}
        </button>
      ))}
    </div>
  );
}

export function GoalPicker({ value, onToggle, max, label }: { value: string[]; onToggle: (v: string) => void; max: number; label: (g: { zh: string; en: string }) => string }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {GOAL_OPTIONS.map((g) => {
        const active = value.includes(g.value);
        const disabled = !active && value.length >= max;
        return (
          <button type="button" key={g.value} onClick={() => onToggle(g.value)} disabled={disabled}
            className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all ${active ? "border-indigo-400 bg-indigo-50 text-indigo-800 font-semibold" : "border-gray-200 text-gray-600 hover:border-indigo-200"} ${disabled ? "opacity-40 cursor-not-allowed" : ""}`}>
            <Check on={active} />
            {label(g)}
          </button>
        );
      })}
    </div>
  );
}
