import { useEffect, useState } from "react";
import { API } from "../api";

export default function ClassList() {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
  console.log("Component mounted");

  API.get("/classes?day=1")
    .then(res => {
      console.log("DATA:", res.data);
      setClasses(res.data);
    })
    .catch(err => console.error(err));
}, []);

  return (
    <div>
      <h3>Classes (Monday)</h3>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Time</th>
            <th>Teacher</th>
          </tr>
        </thead>
        <tbody>
          {classes.map(c => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.time_slot}</td>
              <td>{c.teacher_name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}