export function text(value: unknown, max: number) {
  return String(value ?? "").trim().slice(0, max);
}

export function pick(value: unknown, allowed: readonly { value: string }[]) {
  const v = String(value ?? "");
  return allowed.some((a) => a.value === v) ? v : null;
}

export function pickMany(value: unknown, allowed: readonly { value: string }[]) {
  const values = allowed.map((a) => a.value);
  return Array.isArray(value) ? [...new Set(value.map(String).filter((v) => values.includes(v)))] : [];
}
