import React from "react";
import type { Task } from "../types/Task";

interface CardSettings {
  backgroundColor: string;
  padding: number;
  titleSize: number;
  descriptionSize: number;
}

interface Props {
  task: Task;
  onEdit?: (task: Task) => void;
  onDelete?: (task: Task) => void;
  onComplete?: (task: Task) => void;
  onReturn?: (task: Task) => void;
  onView?: (task: Task) => void;
  cardSettings: CardSettings;
  mode: "dashboard" | "archive"; // добавляем режим
}

const TaskCard: React.FC<Props> = ({
  task,
  onEdit,
  onDelete,
  onComplete,
  onReturn,
  onView,
  cardSettings,
  mode
}) => {
  return (
    <div
      style={{
        backgroundColor: task.backgroundColor || cardSettings.backgroundColor,
        padding: cardSettings.padding,
        borderRadius: "8px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        marginBottom: "12px"
      }}
    >
      <h3 style={{ fontSize: cardSettings.titleSize, margin: "0 0 8px 0" }}>
        {task.title}
      </h3>

      <p style={{ fontSize: cardSettings.descriptionSize, margin: "0 0 8px 0" }}>
        {task.description}
      </p>

      {task.tags && task.tags.length > 0 && (
        <p style={{ fontSize: 12, color: "#555", margin: "0 0 8px 0" }}>
          Теги: {task.tags.join(", ")}
        </p>
      )}

      {task.createdAt && (
        <p style={{ fontSize: 12, color: "#777", margin: "0 0 8px 0" }}>
          Создано: {new Date(task.createdAt).toLocaleString()}
        </p>
      )}

      {task.updatedAt && (
        <p style={{ fontSize: 12, color: "#777", margin: "0 0 12px 0" }}>
          Изменено: {new Date(task.updatedAt).toLocaleString()}
        </p>
      )}

      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        {onView && (
          <button
            style={{
              backgroundColor: "#2196F3",
              color: "white",
              borderRadius: "6px",
              padding: "6px 12px",
              border: "none",
              cursor: "pointer"
            }}
            onClick={() => onView(task)}
          >
            Просмотр
          </button>
        )}

        {mode === "dashboard" && (
          <>
            {onEdit && (
              <button
                style={{
                  backgroundColor: "#4CAF50",
                  color: "white",
                  borderRadius: "6px",
                  padding: "6px 12px",
                  border: "none",
                  cursor: "pointer"
                }}
                onClick={() => onEdit(task)}
              >
                Редактировать
              </button>
            )}
            {onComplete && (
              <button
                style={{
                  backgroundColor: "#388E3C",
                  color: "white",
                  borderRadius: "6px",
                  padding: "6px 12px",
                  border: "none",
                  cursor: "pointer"
                }}
                onClick={() => onComplete(task)}
              >
                Завершить
              </button>
            )}
          </>
        )}

        {mode === "archive" && (
          <>
            {onReturn && (
              <button
                style={{
                  backgroundColor: "#9C27B0",
                  color: "white",
                  borderRadius: "6px",
                  padding: "6px 12px",
                  border: "none",
                  cursor: "pointer"
                }}
                onClick={() => onReturn(task)}
              >
                Вернуть
              </button>
            )}
            {onDelete && (
              <button
                style={{
                  backgroundColor: "#f44336",
                  color: "white",
                  borderRadius: "6px",
                  padding: "6px 12px",
                  border: "none",
                  cursor: "pointer"
                }}
                onClick={() => onDelete(task)}
              >
                Удалить
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
