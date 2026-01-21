"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ name: "", size: "", industry: "", budget: "" });
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/companies", { cache: "no-store" });
      const data = await res.json();
      setList(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function add() {
    if (!form.name || !form.size || !form.industry || !form.budget) return;

    await fetch("/api/companies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        size: Number(form.size),
        industry: form.industry,
        budget: Number(form.budget)
      })
    });

    setForm({ name: "", size: "", industry: "", budget: "" });

    load();
  }

  async function remove(id) {
    await fetch("/api/companies", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    load();
  }

  const largest =
    list.length > 0 ? list.reduce((max, c) => (c.size > max.size ? c : max), list[0]) : null;

  return (
    <main style={{ padding: 20, fontFamily: "system-ui" }}>
      <h1>Leading Market Companies</h1>

      {loading && <p>Loading…</p>}
      {list.map((c) => (
        <p key={c._id}>
          <b>{c.name}</b> — {c.size} employees — {c.industry} — Budget: {c.budget}
          <button onClick={() => remove(c._id)} style={{ marginLeft: 8 }}>
            Delete
          </button>
        </p>
      ))}

      <hr />

      <h3>Add Company</h3>
      <p>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={{ marginRight: 8 }}
        />
        <input
          placeholder="Size"
          type="number"
          value={form.size}
          onChange={(e) => setForm({ ...form, size: e.target.value })}
          style={{ marginRight: 8 }}
        />
        <input
          placeholder="Industry"
          value={form.industry}
          onChange={(e) => setForm({ ...form, industry: e.target.value })}
          style={{ marginRight: 8 }}
        />
        <input
          placeholder="Budget"
          type="number"
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
          style={{ marginRight: 8 }}
        />
        <button onClick={add}>Add</button>
      </p>

      <hr />

      {largest && (
        <p>
          The Largest Company is: <b>{largest.name}</b> from the <b>{largest.industry}</b> section
        </p>
      )}
    </main>
  );
}
