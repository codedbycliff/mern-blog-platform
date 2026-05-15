import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/tasks";

export default function Home() {
  const [title, setTitle] = useState("");
  const [tasks, setTasks] = useState([]);

  // 🟢 TEMP USER (later we replace with JWT userId)
  const userId = "demoUser123";

  // -------------------
  // GET TASKS
  // -------------------
  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${API}/${userId}`);
      setTasks(res.data);
    } catch (err) {
      console.log("Fetch error:", err.message);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // -------------------
  // ADD TASK
  // -------------------
  const addTask = async () => {
    if (!title.trim()) return;

    try {
      await axios.post(API, {
        title,
        userId,
      });

      setTitle("");
      fetchTasks();
    } catch (err) {
      console.log("Add error:", err.message);
    }
  };

  // -------------------
  // DELETE TASK
  // -------------------
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      fetchTasks();
    } catch (err) {
      console.log("Delete error:", err.message);
    }
  };

  // -------------------
  // TOGGLE TASK
  // -------------------
  const toggleTask = async (task) => {
    try {
      await axios.put(`${API}/${task._id}`, {
        completed: !task.completed,
      });

      fetchTasks();
    } catch (err) {
      console.log("Toggle error:", err.message);
    }
  };

  // -------------------
  // UI
  // -------------------
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Task Manager 🚀</h1>

        <div style={styles.inputRow}>
          <input
            style={styles.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter a task..."
          />

          <button style={styles.addBtn} onClick={addTask}>
            Add
          </button>
        </div>

        <ul style={styles.list}>
          {tasks.map((task) => (
            <li key={task._id} style={styles.taskItem}>
              <span
                onClick={() => toggleTask(task)}
                style={{
                  ...styles.taskText,
                  textDecoration: task.completed ? "line-through" : "none",
                  opacity: task.completed ? 0.5 : 1,
                }}
              >
                {task.title}
              </span>

              <button
                style={styles.deleteBtn}
                onClick={() => deleteTask(task._id)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// -------------------
// STYLES
// -------------------
const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f6f8",
    fontFamily: "Arial",
  },
  card: {
    width: "400px",
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  inputRow: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd",
  },
  addBtn: {
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    background: "#4CAF50",
    color: "white",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  taskItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px",
    borderBottom: "1px solid #eee",
  },
  taskText: {
    cursor: "pointer",
  },
  deleteBtn: {
    border: "none",
    background: "red",
    color: "white",
    borderRadius: "5px",
    cursor: "pointer",
    padding: "5px 8px",
  },
};