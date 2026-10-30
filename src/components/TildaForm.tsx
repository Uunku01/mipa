"use client";

import { useState } from "react";
import { CONTACT } from "@/content/site";

export type FormSpec = {
  title: string;
  descr: string;
  fields: { label: string; name: string; type: string; placeholder: string; required: boolean }[];
  button: string;
};

// The original forms posted to Tilda's backend; here they open the visitor's mail app
// addressed to the association with the filled-in fields.
export function TildaForm({ form }: { form: FormSpec }) {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="tilda-form"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const body = form.fields.map((f) => `${f.label || f.placeholder}: ${data.get(f.name) ?? ""}`).join("\n");
        window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(form.title || "mipa.mn")}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
    >
      {form.title && <h2>{form.title}</h2>}
      {form.descr && <p>{form.descr}</p>}
      <div className="tilda-form-fields">
        {form.fields.map((f) => (
          <label key={f.name}>
            <span>{f.label}</span>
            {f.type === "textarea" ? (
              <textarea name={f.name} placeholder={f.placeholder} required={f.required} />
            ) : (
              <input name={f.name} type={f.type} placeholder={f.placeholder} required={f.required} />
            )}
          </label>
        ))}
        <button type="submit">{form.button}</button>
      </div>
      {sent && <p className="tilda-form-sent">✓</p>}
    </form>
  );
}
