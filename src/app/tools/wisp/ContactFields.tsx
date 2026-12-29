import type { Contact, ContactField } from "@/lib/wisp/handoff";
import { FIELD } from "./styles";

const FIELDS: { key: ContactField; label: string; type: string; autoComplete: string }[] = [
  { key: "name", label: "Name", type: "text", autoComplete: "name" },
  { key: "business", label: "Office name", type: "text", autoComplete: "organization" },
  { key: "email", label: "Email", type: "email", autoComplete: "email" },
  { key: "phone", label: "Phone (optional)", type: "tel", autoComplete: "tel" },
];

type Problems = Partial<Record<ContactField, string>>;

/** Moves focus to the first field with a problem. False if there is none. */
export function focusFirstProblem(idPrefix: string, problems: Problems): boolean {
  const first = FIELDS.find((f) => problems[f.key]);
  if (first) document.getElementById(`${idPrefix}-${first.key}`)?.focus();
  return !!first;
}

export default function ContactFields({
  idPrefix,
  contact,
  problems,
  autoFill,
  onChange,
}: {
  idPrefix: string;
  contact: Contact;
  problems: Problems;
  autoFill: boolean;
  onChange: (c: Contact) => void;
}) {
  return (
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      {FIELDS.map((f) => {
        const id = `${idPrefix}-${f.key}`;
        return (
          <div key={f.key}>
            <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-white">
              {f.label}
            </label>
            <input
              id={id}
              type={f.type}
              autoComplete={autoFill ? f.autoComplete : "off"}
              maxLength={200}
              value={contact[f.key]}
              onChange={(e) => onChange({ ...contact, [f.key]: e.target.value })}
              required={f.key !== "phone"}
              aria-invalid={!!problems[f.key]}
              aria-describedby={problems[f.key] ? `${id}-error` : undefined}
              className={FIELD}
            />
            {problems[f.key] && (
              <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-copper-bright">
                {problems[f.key]}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
