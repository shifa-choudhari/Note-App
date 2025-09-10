import React from "react";
import { Tag } from "lucide-react";

export default function TagFilter({ tags, filter, setFilter }) {
  if (tags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => setFilter("")}
        className={`px-3 py-1 rounded-full text-sm border ${
          filter === ""
            ? "bg-slate-900 text-white"
            : "bg-white text-slate-700"
        }`}
      >
        All
      </button>
      {tags.map((t) => (
        <button
          key={t}
          onClick={() => setFilter(t)}
          className={`px-3 py-1 rounded-full text-sm border flex items-center gap-1 ${
            filter === t
              ? "bg-slate-900 text-white"
              : "bg-white text-slate-700"
          }`}
        >
          <Tag size={14} /> {t}
        </button>
      ))}
    </div>
  );
}
