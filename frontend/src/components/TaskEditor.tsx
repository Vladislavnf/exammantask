import React, { useState, useEffect } from "react";
import type { Task } from "../types/Task";

interface CardSettings {
  backgroundColor: string;
  padding: number;
  titleSize: number;
  descriptionSize: number;
}

interface Props {
  editingTask: Task | null;
  onSave: (task: Task) => void;
  onCancel: () => void;
  cardSettings: CardSettings; // ✅ получаем шаблон из App
}

const TaskEditor: React.FC<Props> = ({ editingTask, onSave, onCancel, cardSettings }) => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [tags, setTags] = useState("");
  const [bgColor, setBgColor] = useState(cardSettings.backgroundColor);
  const [titleSize, setTitleSize] = useState(cardSettings.titleSize);
  const [descSize, setDescSize] = useState(cardSettings.descriptionSize);

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDesc(editingTask.description);
      setTags(editingTask.tags.join(", "));
      setBgColor(editingTask.backgroundColor || cardSettings.backgroundColor);
      setTitleSize(editingTask.titleSize || cardSettings.titleSize);
      setDescSize(editingTask.descriptionSize || cardSettings.descriptionSize);
    } else {
      // новые заметки берут значения из шаблона
      setTitle("");
      setDesc("");
      setTags("");
      setBgColor(cardSettings.backgroundColor);
      setTitleSize(cardSettings.titleSize);
      setDescSize(cardSettings.descriptionSize);
    }
  }, [editingTask, cardSettings]);

  const save = () => {
    const now = new Date().toISOString();
    const newTask: Task = {
      id: editingTask ? editingTask.id : Date.now(),
      title,
      description: desc,
      tags: tags.split(",").map(t => t.trim()).filter(Boolean),
      status: editingTask ? editingTask.status : "active",
      createdAt: editingTask ? editingTask.createdAt : now,
      updatedAt: now,
      backgroundColor: bgColor,
      titleSize,
      descriptionSize: descSize,
      completedAt: editingTask?.completedAt ?? null,
      deletedAt: editingTask?.deletedAt ?? null
    };
    onSave(newTask);
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0,0,0,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 999
      }}
    >
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 6px 12px rgba(0,0,0,0.3)",
          width: "360px",
          fontFamily: "sans-serif"
        }}
      >
        <h2 style={{ marginTop: 0, color: "#2e7d32" }}>
          {editingTask ? "Редактирование задачи" : "Создание задачи"}
        </h2>

        <div style={{ marginBottom: "12px" }}>
          <label>Заголовок</label>
          <input
            style={{
              width: "95%",
              padding: "8px",
              borderRadius: "6px",
              border: "2px solid #4CAF50",
              outline: "none",
              fontSize: titleSize
            }}
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label>Описание</label>
          <textarea
            style={{
              width: "95%",
              padding: "8px",
              borderRadius: "6px",
              border: "2px solid #4CAF50",
              outline: "none",
              resize: "none",
              minHeight: "60px",
              fontSize: descSize
            }}
            value={desc}
            onChange={e => setDesc(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label>Теги (через запятую)</label>
          <input
            style={{
              width: "95%",
              padding: "8px",
              borderRadius: "6px",
              border: "2px solid #4CAF50",
              outline: "none"
            }}
            value={tags}
            onChange={e => setTags(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label>Цвет фона</label>
          <input
            type="color"
            value={bgColor}
            onChange={e => setBgColor(e.target.value)}
            style={{ width: "60px", height: "30px", border: "none", cursor: "pointer" }}
          />
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button
            style={{
              backgroundColor: "#4CAF50",
              color: "white",
              padding: "8px 16px",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
              border: "none",
              boxShadow: "0 4px 6px rgba(0,0,0,0.2)"
            }}
            onClick={save}
          >
            Сохранить
          </button>
          <button
            style={{
              backgroundColor: "#9e9e9e",
              color: "white",
              padding: "8px 16px",
              borderRadius: "6px",
              cursor: "pointer",
              border: "none"
            }}
            onClick={onCancel}
          >
            Отмена
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskEditor;
