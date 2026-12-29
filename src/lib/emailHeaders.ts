// Reads the hidden headers of an email. Runs in the visitor's browser and sends nothing.

export interface Hop {
  from: string;
  by: string;
  delay: string;
}

export interface AuthResult {
  spf: "pass" | "fail" | "softfail" | "neutral" | "none" | "unknown";
  dkim: "pass" | "fail" | "none" | "unknown";
  dmarc: "pass" | "fail" | "none" | "unknown";
  spfDetail: string;
  dkimDetail: string;
  dmarcDetail: string;
}

export interface ParsedHeaders {
  from: string;
  to: string;
  subject: string;
  date: string;
  returnPath: string;
  auth: AuthResult;
  hops: Hop[];
  warnings: string[];
}

/** False when what was pasted has none of the lines this tool reads. */
export function foundHeaders(p: ParsedHeaders): boolean {
  const checked = [p.auth.spfDetail, p.auth.dkimDetail, p.auth.dmarcDetail];
  return [p.from, p.to, p.subject, p.date, p.returnPath, ...checked].some(Boolean) || p.hops.length > 0;
}

function getHeader(lines: string[], name: string): string {
  const lower = name.toLowerCase();
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].toLowerCase().startsWith(lower + ":")) {
      let val = lines[i].slice(lower.length + 1).trim();
      while (i + 1 < lines.length && (lines[i + 1].startsWith("\t") || lines[i + 1].startsWith(" "))) {
        val += " " + lines[i + 1].trim();
        i++;
      }
      return val;
    }
  }
  return "";
}

function getAllHeaders(lines: string[], name: string): string[] {
  const lower = name.toLowerCase();
  const results: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].toLowerCase().startsWith(lower + ":")) {
      let val = lines[i].slice(lower.length + 1).trim();
      while (i + 1 < lines.length && (lines[i + 1].startsWith("\t") || lines[i + 1].startsWith(" "))) {
        val += " " + lines[i + 1].trim();
        i++;
      }
      results.push(val);
    }
  }
  return results;
}

function parseAuthResults(authHeader: string): AuthResult {
  const result: AuthResult = {
    spf: "unknown", dkim: "unknown", dmarc: "unknown",
    spfDetail: "", dkimDetail: "", dmarcDetail: "",
  };
  if (!authHeader) {
    result.spf = "none"; result.dkim = "none"; result.dmarc = "none";
    return result;
  }

  const lower = authHeader.toLowerCase();

  const spfMatch = lower.match(/spf=(pass|fail|softfail|neutral|none)/);
  result.spf = (spfMatch?.[1] as AuthResult["spf"]) ?? "unknown";
  result.spfDetail = authHeader.match(/spf=[^\s;]+([^;]*)/i)?.[0] ?? "";

  const dkimMatch = lower.match(/dkim=(pass|fail|none)/);
  result.dkim = (dkimMatch?.[1] as AuthResult["dkim"]) ?? "none";
  result.dkimDetail = authHeader.match(/dkim=[^\s;]+([^;]*)/i)?.[0] ?? "";

  const dmarcMatch = lower.match(/dmarc=(pass|fail|none)/);
  result.dmarc = (dmarcMatch?.[1] as AuthResult["dmarc"]) ?? "none";
  result.dmarcDetail = authHeader.match(/dmarc=[^\s;]+([^;]*)/i)?.[0] ?? "";

  return result;
}

function parseHops(lines: string[]): Hop[] {
  const hops: Hop[] = [];
  const received = getAllHeaders(lines, "received");
  let prevTime: Date | null = null;

  for (const r of received.reverse()) {
    const fromMatch = r.match(/from\s+([^\s]+)/i);
    const byMatch = r.match(/by\s+([^\s]+)/i);
    const dateMatch = r.match(/;\s*(.+)$/i);

    const from = fromMatch?.[1] ?? "unknown";
    const by = byMatch?.[1] ?? "unknown";
    let delay = "";

    if (dateMatch) {
      try {
        const d = new Date(dateMatch[1].trim());
        if (!isNaN(d.getTime())) {
          if (prevTime) {
            const diff = Math.abs(d.getTime() - prevTime.getTime());
            const secs = Math.round(diff / 1000);
            delay = secs < 60 ? `${secs}s` : `${Math.floor(secs / 60)}m ${secs % 60}s`;
          }
          prevTime = d;
        }
      } catch { /* ignore */ }
    }
    hops.push({ from, by, delay });
  }
  return hops;
}

export function parseHeaders(raw: string): ParsedHeaders {
  const lines = raw.split(/\r?\n/);
  const warnings: string[] = [];

  const from = getHeader(lines, "from");
  const returnPath = getHeader(lines, "return-path");
  const auth = parseAuthResults(getHeader(lines, "authentication-results") || getHeader(lines, "arc-authentication-results"));

  const domain = (v: string) => v.match(/@([^>\s]+)/)?.[1]?.toLowerCase();
  const fromDomain = domain(from);
  const returnDomain = domain(returnPath);
  if (fromDomain && returnDomain && fromDomain !== returnDomain) {
    warnings.push(
      `The From address uses ${fromDomain}, but bounced mail goes to ${returnDomain}. Newsletters often do this. In a personal message it's a reason to be careful.`,
    );
  }
  if (auth.spf === "fail" || auth.spf === "softfail") {
    warnings.push("SPF did not pass. The server that sent this isn't on the sender's list of allowed servers.");
  }
  if (auth.dkim === "fail") warnings.push("DKIM did not pass. The message may have been changed on the way, or the signature is wrong.");
  if (auth.dmarc === "fail") warnings.push("DMARC did not pass. The message doesn't match what the sender's domain says about its own mail.");

  return {
    from,
    to: getHeader(lines, "to"),
    subject: getHeader(lines, "subject"),
    date: getHeader(lines, "date"),
    returnPath,
    auth,
    hops: parseHops(lines),
    warnings,
  };
}

/** Made-up headers, to show what the tool does. */
export const EXAMPLE = `Received: from mail.example.org (mail.example.org [192.0.2.10])
        by mx.example.com with ESMTPS id abc123
        ; Mon, 26 May 2026 10:00:05 +0000
Received: by mail.example.org with SMTP id abc
        for <user@example.com>; Mon, 26 May 2026 03:00:01 -0700
Authentication-Results: mx.example.com;
       spf=pass (mx.example.com: domain of sender@example.org designates 192.0.2.10 as permitted sender) smtp.mailfrom=sender@example.org;
       dkim=pass header.i=@example.org header.s=20210112;
       dmarc=pass (p=NONE sp=QUARANTINE dis=NONE) header.from=example.org
From: "Pat Sender" <sender@example.org>
To: user@example.com
Subject: Test email for header analysis
Date: Mon, 26 May 2026 10:00:00 +0000
Message-ID: <abc123@mail.example.org>
Return-Path: <sender@example.org>`;
