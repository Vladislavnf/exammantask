import React, { useState } from "react";
import type { Task } from "../types/Task";
import TaskEditor from "../components/TaskEditor";
import TaskView from "../components/TaskView";
import TaskCard from "../components/TaskCard";

interface CardSettings {
  backgroundColor: string;
  padding: number;
  titleSize: number;
  descriptionSize: number;
}

interface Props {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  returnTask: (task: Task) => void;
  cardSettings: CardSettings; //настройки нотов
}

const Archive: React.FC<Props> = ({ tasks, setTasks, returnTask, cardSettings }) => {
  const [showEditor, setShowEditor] = useState(false);
  const [showView, setShowView] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // архивные задачи (все кроме активных)
  const archived = tasks.filter(t => t.status !== "active");

  // сохранение изменений
  const saveTask = (task: Task) => {
    setTasks(prev => prev.map(t => t.id === task.id ? task : t));
    setShowEditor(false);
    setEditingTask(null);
  };

  // окончательное удаление
  const deleteTask = (task: Task) => {
    setTasks(prev => prev.filter(t => t.id !== task.id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Архив</h2>

      {archived.length === 0 && (
        <p style={{ color: "#555" }}>Архив пуст</p>
      )}

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {archived.map((t: Task) => (
          <TaskCard
            key={t.id}
            task={t}
            onView={(task: Task) => { setEditingTask(task); setShowView(true); }}
            onDelete={deleteTask}
            onReturn={returnTask}
            cardSettings={cardSettings}
            mode="archive"
          />
        ))}
      </div>

      {/* редактор */}
      {showEditor && (
        <TaskEditor
          editingTask={editingTask}
          onSave={saveTask}
          onCancel={() => setShowEditor(false)}
          cardSettings={cardSettings}   //передаём параметры (settings kartochki)
        />
      )}

      {/* просмотр */}
      {showView && editingTask && (
        <TaskView task={editingTask} onClose={() => setShowView(false)} />
      )}
    </div>
  );
};

export default Archive;
