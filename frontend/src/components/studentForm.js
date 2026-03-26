import { useState } from "react";
import { API } from "../api";

export default function StudentForm() {
  const [form, setForm] = useState({
    name: "",
    parent_id: 1,
  });

  const submit = async () => {
    await API.post("/students", form);
    alert("Student created");
  };

  return (
    <div>
      <h3>Create Student</h3>
      <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Parent ID" onChange={e => setForm({ ...form, parent_id: e.target.value })} />
      <button onClick={submit}>Create</button>
    </div>
  );
}