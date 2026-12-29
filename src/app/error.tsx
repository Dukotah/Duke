"use client";

import { useEffect } from "react";
import { ButtonLink, ButtonRow } from "@/components/compliance/links";
import { H1, LEAD } from "@/components/compliance/styles";
import { PHONE, PHONE_HREF } from "@/config/site";

// Shown inside the root layout, so it has no <html> or <body> of its own.
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="theme-dark flex min-h-screen items-center px-5 py-24 font-[family-name:var(--font-heading)] sm:px-8">
      <div className="mx-auto w-full max-w-3xl">
        <h1 className={H1}>Something went wrong on our side</h1>
        <p className={`${LEAD} mb-8 mt-6`}>Try again. If it keeps happening, call and we&apos;ll help you directly.</p>
        <ButtonRow>
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-copper px-6 py-3 text-base font-semibold transition-colors hover:bg-copper-bright"
          >
            Try again
          </button>
          <ButtonLink href={PHONE_HREF} look="second">Call {PHONE}</ButtonLink>
          <ButtonLink href="/" look="second">Home page</ButtonLink>
        </ButtonRow>
      </div>
    </main>
  );
}
