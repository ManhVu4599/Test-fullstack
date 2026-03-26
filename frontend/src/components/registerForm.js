import { useState } from "react";
import { API } from "../api";

export default function RegisterForm() {
  const [classId, setClassId] = useState("");
  const [studentId, setStudentId] = useState("");

  const submit = async () => {
    await API.post(`/classes/${classId}/register`, {
      student_id: studentId,
    });
    alert("Registered");
  };

  return (
    <div>
      <h3>Register Class</h3>
      <input placeholder="Class ID" onChange={e => setClassId(e.target.value)} />
      <input placeholder="Student ID" onChange={e => setStudentId(e.target.value)} />
      <button onClick={submit}>Register</button>
    </div>
  );
}