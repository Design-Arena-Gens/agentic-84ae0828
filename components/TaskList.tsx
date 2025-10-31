"use client";

import { useEffect, useMemo, useState } from "react";
import { deleteTaskById, getAllTasks, toggleTaskDone, Task } from "@lib/db";

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const data = await getAllTasks();
      setTasks(data);
      setLoading(false);
    })();
  }, []);

  const sorted = useMemo(() => {
    return [...tasks].sort((a, b) => b.createdAt - a.createdAt);
  }, [tasks]);

  async function onToggle(id: number) {
    await toggleTaskDone(id);
    setTasks(await getAllTasks());
  }

  async function onDelete(id: number) {
    await deleteTaskById(id);
    setTasks(await getAllTasks());
  }

  if (loading) return <div>???????...</div>;
  if (!sorted.length) return <div>??? ????? ???. ????? ????? ???? ???.</div>;

  return (
    <ul className="task-list">
      {sorted.map((t) => (
        <li key={t.id} className={`task ${t.isDone ? "done" : ""}`}>
          <div className="task-main">
            <label className="checkbox">
              <input type="checkbox" checked={t.isDone} onChange={() => onToggle(t.id!)} />
              <span></span>
            </label>
            <div className="task-content">
              <div className="task-title">{t.title || "?? ????????"}</div>
              {t.content && <div className="task-desc">{t.content}</div>}
              {t.audioBlob && (
                <audio controls src={URL.createObjectURL(t.audioBlob)} className="task-audio" />
              )}
            </div>
          </div>
          <div className="task-actions">
            <button className="btn danger" onClick={() => onDelete(t.id!)}>???????</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
