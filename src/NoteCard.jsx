import React from "react";
import { Trash2 } from "lucide-react";

export default function NoteCard({ note, onDelete }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col">
      <div className="flex justify-between items-center mb-2">
        <h2 className="font-semibold">{note.title}</h2>
        <button
          onClick={() => onDelete(note.id)}
          className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl"
        >
          <Trash2 size={16} />
        </button>
      </div>
      <p className="text-sm text-slate-600 mb-2">{note.content}</p>
      <div className="flex flex-wrap gap-2 mt-auto">
        {note.tags.map((t) => (
          <span
            key={t}
            className="px-2 py-0.5 text-xs rounded-full bg-slate-100 text-slate-600"
          >
            #{t}
          </span>
        ))}
      </div>
    </div>
  );
}
