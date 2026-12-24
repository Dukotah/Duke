// The password tool. The password stays in the browser. The leak lookup sends only
// the first five characters of its SHA-1 hash to Have I Been Pwned.

export type Strength = { score: 0 | 1 | 2 | 3 | 4; label: string; tips: string[] };

const LABELS = ["Very weak", "Weak", "Fair", "Strong", "Very strong"];

export function passwordStrength(password: string): Strength {
  const tips: string[] = [];
  let score = 0;

  // Length leads. NIST SP 800-63B-4 asks for 15 characters when a password is the
  // only step, and says not to demand capitals, numbers or symbols. So a mix can
  // add a point, but no tip asks for one.
  for (const enough of [8, 12, 15, 20]) if (password.length >= enough) score++;
  if (password.length < 15) tips.push("Make it longer. Aim for 15 characters or more. Four or more random words work well.");
  const kinds = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((k) => k.test(password)).length;
  if (password.length >= 8 && kinds >= 3) score++;

  // An easy guess stays an easy guess, however long it is.
  const repeats = new Set(password.toLowerCase()).size < 5;
  if (repeats || [/^[0-9]+$/, /password/i, /qwerty/i, /123/].some((p) => p.test(password))) {
    tips.unshift("Leave out easy guesses, like “password” or 123.");
    score = Math.min(score, password.length >= 15 ? 2 : 1);
  }
  const capped = Math.min(score, 4) as Strength["score"];
  return { score: capped, label: LABELS[capped], tips: capped === 4 ? [] : tips };
}

export type LeakResult = { kind: "found"; times: number } | { kind: "clear" } | { kind: "error" };

async function sha1(text: string): Promise<string> {
  const hash = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(text));
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
}

export async function checkLeaks(password: string, get: typeof fetch = fetch): Promise<LeakResult> {
  try {
    const hash = await sha1(password);
    const res = await get(`https://api.pwnedpasswords.com/range/${hash.slice(0, 5)}`, {
      headers: { "Add-Padding": "true" },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return { kind: "error" };
    for (const line of (await res.text()).split("\n")) {
      const [rest, count] = line.trim().split(":");
      // Padding rows have a count of 0. They aren't real matches.
      if (rest.toUpperCase() === hash.slice(5) && Number(count) > 0) return { kind: "found", times: Number(count) };
    }
    return { kind: "clear" };
  } catch {
    return { kind: "error" };
  }
}
