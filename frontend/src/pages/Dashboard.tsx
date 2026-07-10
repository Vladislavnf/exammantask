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
  cardSettings: CardSettings; // настройки карточки(заметки)
}

const Dashboard: React.FC<Props> = ({ tasks, setTasks, cardSettings }) => {
  const [showEditor, setShowEditor] = useState(false);
  const [showView, setShowView] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // сохранение
  const saveTask = (task: Task) => {
    if (tasks.some(t => t.id === task.id)) {
      setTasks(prev => prev.map(t => t.id === task.id ? task : t));
    } else {
      setTasks(prev => [...prev, task]);
    }
    setShowEditor(false);
    setEditingTask(null);
  };

  // удаление
  const deleteTask = (task: Task) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === task.id ? { ...t, status: "deleted", deletedAt: new Date().toISOString() } : t
      )
    );
  };

  // завершение
  const completeTask = (task: Task) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === task.id ? { ...t, status: "completed", completedAt: new Date().toISOString() } : t
      )
    );
  };

  // возврат из архива
  const returnTask = (task: Task) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === task.id ? { ...t, status: "active", updatedAt: new Date().toISOString() } : t
      )
    );
  };

  // активные задачи
  const current = tasks.filter(t => t.status === "active");

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      {/* Левая колонка — создание */}
      <div
        style={{
          width: "200px",
          height: "200px",
          border: "2px dashed #4CAF50",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          fontSize: "40px",
          color: "#4CAF50"
        }}
        onClick={() => { setEditingTask(null); setShowEditor(true); }}
      >
        +
      </div>

      {/* Правая колонка — задачи */}
      <div style={{ flex: 1 }}>
        {current.map((t: Task) => (
          <TaskCard
            key={t.id}
            task={t}
            onView={(task: Task) => { setEditingTask(task); setShowView(true); }}
            onEdit={(task: Task) => { setEditingTask(task); setShowEditor(true); }}
            onDelete={deleteTask}
            onComplete={completeTask}
            onReturn={returnTask}
            cardSettings={cardSettings}
            mode="dashboard"
          />
        ))}
      </div>

      {/* Редактор / Просмотр */}
      {showEditor && (
        <TaskEditor
          editingTask={editingTask}
          onSave={saveTask}
          onCancel={() => setShowEditor(false)}
          cardSettings={cardSettings} //передача шаблона из сетингов , там меняем фон , размер заголовка , размер текста и при создании новой заметки будет подставляться стиль заметки из настроек
        />
      )}
      {showView && editingTask && (
        <TaskView task={editingTask} onClose={() => setShowView(false)} />
      )}
    </div>
  );
};

export default Dashboard;
