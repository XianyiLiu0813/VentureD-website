import { randomInt } from "crypto";

// No 0/O/1/I so codes survive being read aloud or copied from a screenshot.
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function makeCode(prefix: string, length: number) {
  let s = "";
  for (let i = 0; i < length; i++) s += ALPHABET[randomInt(ALPHABET.length)];
  return `${prefix}-${s}`;
}

export function normalizeCode(input: unknown) {
  return String(input ?? "").trim().toUpperCase();
}
