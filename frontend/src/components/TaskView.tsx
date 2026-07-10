import React from "react";
import type { Task } from "../types/Task";

interface Props {
  task: Task;
  onClose: () => void;
}

const TaskView: React.FC<Props> = ({ task, onClose }) => {
  return (
    <div
      style={{
        position: "fixed",
        top: "20%",
        left: "30%",
        background: "white",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        width: "300px",
        zIndex: 1000
      }}
    >
      <h2>Просмотр задачи</h2>

      <div style={{ marginBottom: "10px" }}>
        <strong>Заголовок:</strong> {task.title}
      </div>

      <div style={{ marginBottom: "10px" }}>
        <strong>Описание:</strong> {task.description}
      </div>

      {task.tags && task.tags.length > 0 && (
        <div style={{ marginBottom: "10px" }}>
          <strong>Теги:</strong> {task.tags.join(", ")}
        </div>
      )}

      <div style={{ marginBottom: "10px" }}>
        <strong>Статус:</strong> {task.status}
      </div>

      {task.createdAt && (
        <div style={{ marginBottom: "10px" }}>
          <strong>Создано:</strong> {new Date(task.createdAt).toLocaleString()}
        </div>
      )}

      {task.updatedAt && (
        <div style={{ marginBottom: "10px" }}>
          <strong>Изменено:</strong> {new Date(task.updatedAt).toLocaleString()}
        </div>
      )}

      {task.completedAt && (
        <div style={{ marginBottom: "10px" }}>
          <strong>Завершено:</strong> {new Date(task.completedAt).toLocaleString()}
        </div>
      )}

      {task.deletedAt && (
        <div style={{ marginBottom: "10px" }}>
          <strong>Удалено:</strong> {new Date(task.deletedAt).toLocaleString()}
        </div>
      )}

      <div style={{ marginBottom: "10px" }}>
        <strong>Цвет фона:</strong>{" "}
        <span
          style={{
            display: "inline-block",
            width: "20px",
            height: "20px",
            backgroundColor: task.backgroundColor || "#ffffff",
            border: "1px solid #ccc",
            verticalAlign: "middle"
          }}
        />
      </div>

      <div style={{ textAlign: "right" }}>
        <button
          style={{
            backgroundColor: "#999",
            color: "white",
            padding: "8px 16px",
            borderRadius: "4px",
            cursor: "pointer",
            border: "none"
          }}
          onClick={onClose}
        >
          Закрыть
        </button>
      </div>
    </div>
  );
};

export default TaskView;
