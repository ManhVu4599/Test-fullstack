import { useState } from "react";
import { API } from "../api";

export default function ParentForm() {
  const [form, setForm] = useState({ name: "", phone: "", email: "" });

  const submit = async () => {
    await API.post("/parents", form);
    alert("Parent created");
  };

  return (
    <div>
      <h3>Create Parent</h3>
      <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Phone" onChange={e => setForm({ ...form, phone: e.target.value })} />
      <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
      <button onClick={submit}>Create</button>
    </div>
  );
}