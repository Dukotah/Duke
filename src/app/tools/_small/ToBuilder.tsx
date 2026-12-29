"use client";

import Link from "next/link";
import { GHOST_BUTTON } from "@/app/tools/wisp/styles";
import { BUILDER_URL } from "@/content/compliance/contact";
import { carry, type Carry } from "@/lib/wisp/carry";

/** To the plan builder, with what they entered here kept in this browser for it. Without a script it's a plain link. */
export default function ToBuilder({ bring, children }: { bring: Carry | null; children: string }) {
  return (
    <Link href={BUILDER_URL} onClick={() => bring && carry(bring)} onAuxClick={() => bring && carry(bring)} className={GHOST_BUTTON}>
      {children}
    </Link>
  );
}
