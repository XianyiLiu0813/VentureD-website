export const IDENTITY_GRADIENTS: Record<string, string> = {
  student: "linear-gradient(135deg, #6366f1, #8b5cf6)",
  developer: "linear-gradient(135deg, #0ea5e9, #6366f1)",
  founder: "linear-gradient(135deg, #f97316, #ec4899)",
};

export const IDENTITY_COLORS: Record<string, string> = { student: "#6366f1", developer: "#0ea5e9", founder: "#f97316" };

export function Avatar({ name, identity, size = 44 }: { name: string; identity: string; size?: number }) {
  const initial = (name.trim()[0] ?? "?").toUpperCase();
  return (
    <span
      className="inline-flex items-center justify-center rounded-full font-black text-white shrink-0 ring-2 ring-white"
      style={{ width: size, height: size, fontSize: size * 0.42, background: IDENTITY_GRADIENTS[identity] ?? IDENTITY_GRADIENTS.student }}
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
