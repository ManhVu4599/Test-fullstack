import { useState } from "react";
import { API } from "../api";

export default function StudentForm() {
  const [form, setForm] = useState({
    name: "",
    dob: "",
    gender: "",
    current_grade: "",
    parent_id: "",
  });

  const submit = async () => {
    // validate
    if (!form.name || !form.parent_id) {
      return alert("Missing required fields");
    }

    try {
      const payload = {
        name: form.name,
        dob: form.dob,
        gender: form.gender,
        current_grade: Number(form.current_grade),
        parent_id: Number(form.parent_id),
      };

      console.log("PAYLOAD:", payload); // debug

      await API.post("/students", payload);

      alert("Student created");

      // reset form
      setForm({
        name: "",
        dob: "",
        gender: "",
        current_grade: "",
        parent_id: "",
      });

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error creating student");
    }
  };

  return (
    <div>
      <h3>Create Student</h3>

      <input
        placeholder="Name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="DOB (yyyy-mm-dd)"
        value={form.dob}
        onChange={e => setForm({ ...form, dob: e.target.value })}
      />

      <input
        placeholder="Gender (male/female)"
        value={form.gender}
        onChange={e => setForm({ ...form, gender: e.target.value })}
      />

      <input
        placeholder="Current Grade"
        value={form.current_grade}
        onChange={e => setForm({ ...form, current_grade: e.target.value })}
      />

      <input
        placeholder="Parent ID"
        value={form.parent_id}
        onChange={e => setForm({ ...form, parent_id: e.target.value })}
      />

      <button onClick={submit}>Create Student</button>
    </div>
  );
}