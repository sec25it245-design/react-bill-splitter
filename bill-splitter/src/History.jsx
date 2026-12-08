import { useEffect, useState } from "react";

const API = "https://react-bill-splitter.onrender.com/api/bills";

export default function History({ bill, tip, people }) {
  const [list, setList] = useState([]);
  const [error, setError] = useState("");

  async function request(url, options) {
    try {
      const res = await fetch(url, options);
      if (!res.ok) throw new Error((await res.json()).error);
      setError("");
      return await res.json();
    } catch (err) {
      setError(err.message);
    }
  }

  async function load() {
    const data = await request(API);
    if (data) setList(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function save() {
    const saved = await request(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bill, tip, people }),
    });
    if (saved) load();
  }

  async function remove(id) {
    const done = await request(`${API}/${id}`, { method: "DELETE" });
    if (done) load();
  }

  return (
    <div>
      <button type="button" onClick={save}>
        Save Bill
      </button>
      {error && <p role="alert">{error}</p>}
      <h3>History</h3>
      {list.map((b) => (
        <p key={b._id}>
          ₹{b.bill.toFixed(2)} | {b.people} people | ₹{b.perPerson.toFixed(2)}{" "}
          each{" "}
          <button type="button" onClick={() => remove(b._id)}>
            Delete
          </button>
        </p>
      ))}
    </div>
  );
}
