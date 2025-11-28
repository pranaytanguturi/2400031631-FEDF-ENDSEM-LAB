import React, { useState, useMemo } from "react";

/**
 * StudentList
 * props:
 *  - students: array of { roll: string, name: string }
 *
 * Behavior:
 *  - live filter by name or roll as user types
 *  - highlights the matched substring
 */
export default function StudentList({ students = [] }) {
  const [query, setQuery] = useState("");

  // normalized query for comparisons
  const q = query.trim().toLowerCase();

  // compute filtered list with useMemo for performance (recomputes only when students or q change)
  const filtered = useMemo(() => {
    if (!q) return students;
    return students.filter(({ name, roll }) => {
      return (
        (name || "").toLowerCase().includes(q) ||
        (roll || "").toLowerCase().includes(q)
      );
    });
  }, [students, q]);

  // simple highlight helper: returns JSX with <mark> wrapping matches
  function highlight(text) {
    if (!q) return text;
    const re = new RegExp(`(${escapeRegExp(q)})`, "ig");
    const parts = text.split(re);
    return parts.map((part, i) =>
      re.test(part) ? <mark key={i}>{part}</mark> : <span key={i}>{part}</span>
    );
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  return (
    <section className="student-section">
      <label htmlFor="search" className="sr-only">Search students</label>
      <input
        id="search"
        type="search"
        placeholder="Search by name or roll no..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && setQuery("")}
        className="search-input"
        autoComplete="off"
      />

      <div className="meta">
        Showing <strong>{filtered.length}</strong> of {students.length}
      </div>

      <ul className="student-list" aria-live="polite">
        {filtered.map((s) => (
          <li key={s.roll} className="student-item">
            <div className="student-roll">{highlight(s.roll)}</div>
            <div className="student-name"> - {highlight(s.name)}</div>
          </li>
        ))}

        {filtered.length === 0 && (
          <li className="no-results">No students match “{query}”</li>
        )}
      </ul>
    </section>
  );
}
