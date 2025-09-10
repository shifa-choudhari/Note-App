import React, { useState, useEffect } from "react";
import Header from "./Header";
import NoteForm from "./NoteForm";
import NoteCard from "./NoteCard";
import TagFilter from "./TagFilter";
import uid from "./uid";

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [filter, setFilter] = useState("");

  // Load from localStorage
  useEffect(() => {
    const raw = localStorage.getItem("notes-app");
    if (raw) setNotes(JSON.parse(raw));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("notes-app", JSON.stringify(notes));
  }, [notes]);

  const addNote = (draft) => {
    const tags = draft.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    setNotes([{ id: uid(), ...draft, tags }, ...notes]);
  };

  const deleteNote = (id) => setNotes(notes.filter((n) => n.id !== id));

  const filteredNotes = filter
    ? notes.filter((n) => n.tags.includes(filter))
    : notes;

  const allTags = [...new Set(notes.flatMap((n) => n.tags))];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header />
      <main className="max-w-3xl mx-auto p-4 space-y-6">
        <NoteForm onAdd={addNote} />
        <TagFilter tags={allTags} filter={filter} setFilter={setFilter} />
        <div className="grid md:grid-cols-2 gap-4">
          {filteredNotes.map((n) => (
            <NoteCard key={n.id} note={n} onDelete={deleteNote} />
          ))}
          {filteredNotes.length === 0 && (
            <p className="text-slate-500">No notes found.</p>
          )}
        </div>
      </main>
    </div>
  );
}
