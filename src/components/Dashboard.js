import { useEffect, useState } from "react";
import API from "../api";

export default function Dashboard() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const load = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      alert("Please login again.");
    }
  };

  const add = async () => {
    if (!task) return;
    await API.post("/tasks", { title: task });
    setTask("");
    load();
  };

  const remove = async (id) => {
    await API.delete(`/tasks/${id}`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>

      <input
        placeholder="New Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={add}>Add</button>

      <ul>
        {tasks.map((t) => (
          <li key={t._id}>
            {t.title}
            <button onClick={() => remove(t._id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
