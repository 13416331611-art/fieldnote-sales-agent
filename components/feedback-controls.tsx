"use client";

import { Ban, Check, ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";

const options = [{ value: "good", label: "Good lead", icon: ThumbsUp }, { value: "bad", label: "Bad lead", icon: ThumbsDown }, { value: "already_customer", label: "Already customer", icon: Check }, { value: "do_not_contact", label: "Do not contact", icon: Ban }];

export function FeedbackControls({ leadId }: { leadId: string }) {
  const [selected, setSelected] = useState("");
  const [saving, setSaving] = useState(false);
  async function submit(value: string) {
    setSaving(true);
    const response = await fetch(`/api/leads/${leadId}/feedback`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ value }) });
    if (response.ok) setSelected(value);
    setSaving(false);
  }
  return <div className="feedbackControls">{options.map(({ value, label, icon: Icon }) => <button disabled={saving} className={selected === value ? "selected" : ""} onClick={() => submit(value)} key={value}><Icon size={14} />{selected === value ? "Saved" : label}</button>)}</div>;
}
