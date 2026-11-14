export const ROLE_COLORS: Record<string, string> = { explorer: "#0ea5e9", builder: "#6366f1", storyteller: "#f97316" };

const ROLE_GRADIENTS: Record<string, string> = {
  explorer: "linear-gradient(135deg, #22d3ee, #0ea5e9)",
  builder: "linear-gradient(135deg, #6366f1, #8b5cf6)",
  storyteller: "linear-gradient(135deg, #f97316, #ec4899)",
};
const FALLBACK = "linear-gradient(135deg, #818cf8, #a78bfa)";

export function roleColor(role: string | null | undefined) {
  return (role && ROLE_COLORS[role]) || "#8b5cf6";
}

export function Avatar({ name, role, size = 44 }: { name: string; role?: string | null; size?: number }) {
  const initial = (name.trim()[0] ?? "?").toUpperCase();
  return (
    <span
      className="inline-flex items-center justify-center rounded-full font-black text-white shrink-0 ring-2 ring-white"
      style={{ width: size, height: size, fontSize: size * 0.42, background: (role && ROLE_GRADIENTS[role]) || FALLBACK }}
      aria-hidden="true"
    >
      {initial}
    </span>
  );
}

export function EmptySlot({ size = 44 }: { size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-full border-2 border-dashed border-indigo-200 bg-white text-indigo-300 font-bold shrink-0"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
      aria-hidden="true"
    >
      +
    </span>
  );
}
