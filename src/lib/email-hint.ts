/** Common slips in the part after the @. A suggestion only: the visitor decides. */
const SLIPS: Record<string, string> = {
  "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gmail.co": "gmail.com", "gmail.con": "gmail.com", "gamil.com": "gmail.com", "gnail.com": "gmail.com",
  "yaho.com": "yahoo.com", "yahoo.con": "yahoo.com", "yhaoo.com": "yahoo.com",
  "hotmial.com": "hotmail.com", "hotmail.con": "hotmail.com",
  "outlok.com": "outlook.com", "outlook.con": "outlook.com",
  "iclod.com": "icloud.com", "icloud.con": "icloud.com",
};

export function suggestEmail(value: string): string | null {
  const at = value.trim().lastIndexOf("@");
  if (at < 1) return null;
  const fix = SLIPS[value.trim().slice(at + 1).toLowerCase()];
  return fix ? `${value.trim().slice(0, at)}@${fix}` : null;
}
