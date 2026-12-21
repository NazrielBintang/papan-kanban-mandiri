// src/components/TaskList.jsx
import { useState } from "react";

function TaskList({ tasks, searchQuery, onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState("Semua");
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTasks = tasks.filter((task) => {
    const matchFilter =
      filter === "Aktif"
        ? !task.completed
        : filter === "Selesai"
          ? task.completed
          : true;
    const matchSearch = task.title.toLowerCase().includes(normalizedQuery);
    return matchFilter && matchSearch;
  });

  return (
    <div>
      <div className="baris">
        {["Semua", "Aktif", "Selesai"].map((tab) => (
          <button
            key={tab}
            type="button"
            className={`tombol tombol-filter ${filter === tab ? "aktif" : ""}`}
            onClick={() => setFilter(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <p className="kosong">
          {normalizedQuery
            ? `Tidak ada tugas "${searchQuery}" pada filter "${filter}".`
            : `Tidak ada tugas pada filter "${filter}".`}
        </p>
      ) : (
        <ul className="daftar-tugas">
          {filteredTasks.map((task) => (
            <li key={task.id} className="item-tugas">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
              />
              <span
                className={`judul-tugas ${task.completed ? "selesai" : ""}`}
              >
                {task.title}
              </span>
              <span className={`badge badge-${task.priority}`}>
                {task.priority}
              </span>
              <button
                type="button"
                className="tombol tombol-hapus"
                onClick={() => onDeleteTask(task.id)}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
