"use client";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-12 items-center justify-center rounded-md bg-copper px-6 py-3 text-base font-semibold transition-colors hover:bg-copper-bright"
    >
      Print the sample
    </button>
  );
}
