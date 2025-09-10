import React, { useState } from "react";
import { Plus } from "lucide-react";

export default function NoteForm({ onAdd }) {
  const [draft, setDraft] = useState({ title: "", content: "", tags: "" });

  const submit = (e) => {
    e.preventDefault();
    if (!draft.title.trim()) return;
    onAdd(draft);
    setDraft({ title: "", content: "", tags: "" });
  };

  return (
    <form
      onSubmit={submit}
      className="bg-white border border-slate-200 rounded-2xl shadow p-4 space-y-2"
    >
      <input
        value={draft.title}
        onChange={(e) => setDraft({ ...draft, title: e.target.value })}
        placeholder="Note title"
        className="w-full rounded-xl border px-3 py-2"
      />
      <textarea
        value={draft.content}
        onChange={(e) => setDraft({ ...draft, content: e.target.value })}
        placeholder="Write your note..."
        className="w-full rounded-xl border px-3 py-2 h-24"
      />
      <input
        value={draft.tags}
        onChange={(e) => setDraft({ ...draft, tags: e.target.value })}
        placeholder="Tags (comma separated)"
        className="w-full rounded-xl border px-3 py-2"
      />
      <button className="w-full px-3 py-2 rounded-xl bg-slate-900 text-white hover:opacity-90 flex items-center justify-center gap-2">
        <Plus size={16} /> Add Note
      </button>
    </form>
  );
}
