/** Unambiguous characters: no 0/O, 1/I/L. */
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

/**
 * Human-readable lead reference, e.g. `HB-261206-K7QM`.
 * Short enough to read out on the phone, random enough not to collide
 * within a day.
 */
export function createLeadReference(date = new Date()): string {
  const yymmdd = date.toISOString().slice(2, 10).replaceAll("-", "");
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  const suffix = Array.from(bytes, (byte) => ALPHABET[byte % ALPHABET.length]).join("");
  return `HB-${yymmdd}-${suffix}`;
}
