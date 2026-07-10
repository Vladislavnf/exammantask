import React, { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Archive from "./pages/Archive";
import Settings from "./Settings";
import type { Task } from "./types/Task";

interface CardSettings {
  backgroundColor: string;
  padding: number;
  titleSize: number;
  descriptionSize: number;
}

const App: React.FC = () => {
  const [page, setPage] = useState<"dashboard" | "archive" | "settings">("dashboard");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState("");
  const [fields, setFields] = useState<string[]>(["title", "description", "tags"]);

  // Загружаем настройки карточек из localStorage
  const saved = localStorage.getItem("cardSettings");
  const initialSettings: CardSettings = saved
    ? JSON.parse(saved)
    : {
        backgroundColor: "#ffffff",
        padding: 10,
        titleSize: 16,
        descriptionSize: 14,
      };

  const [cardSettings, setCardSettings] = useState<CardSettings>(initialSettings);

  // фильтрация задач
  const filtered = tasks.filter((t: Task) => {
    const text = search.toLowerCase();
    const allSelected = fields.length === 3;
    if (allSelected) {
      return (
        t.title.toLowerCase().includes(text) ||
        t.description.toLowerCase().includes(text) ||
        t.tags.some(tag => tag.toLowerCase().includes(text))
      );
    }
    return fields.some(f => {
      if (f === "title") return t.title.toLowerCase().includes(text);
      if (f === "description") return t.description.toLowerCase().includes(text);
      if (f === "tags") return t.tags.some(tag => tag.toLowerCase().includes(text));
      return false;
    });
  });

  const returnTask = (task: Task) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === task.id ? { ...t, status: "active", updatedAt: new Date().toISOString() } : t
      )
    );
  };

  // стиль для кнопок в шапке
  const headerButtonStyle: React.CSSProperties = {
    backgroundColor: "#388E3C",
    color: "white",
    border: "2px solid #2e7d32",
    borderRadius: "6px",
    padding: "4px 10px",
    cursor: "pointer",
    fontWeight: "bold",
    boxShadow: "0 3px 5px rgba(0,0,0,0.2)",
    transition: "all 0.2s ease"
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
        fontFamily: "sans-serif",
        overflowY: "auto"
      }}
    >
      {/* верхняя шапка */}
      <div
        style={{
          width: "100%",
          backgroundColor: "#4CAF50",
          padding: "8px 16px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          color: "white",
          boxSizing: "border-box",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
          borderBottom: "2px solid #2e7d32"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <h1 style={{ margin: 0, fontSize: "18px", fontWeight: "bold" }}>Мои задачи</h1>
          <button style={headerButtonStyle} onClick={() => setPage("dashboard")}>Задачи</button>
          <button style={headerButtonStyle} onClick={() => setPage("archive")}>Архив</button>
          <button style={headerButtonStyle} onClick={() => setPage("settings")}>Настройки</button>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Поиск..."
            style={{
              width: "140px",
              padding: "4px 8px",
              borderRadius: "4px",
              border: "2px solid #2e7d32",
              outline: "none"
            }}
          />
          <label>
            <input
              type="checkbox"
              checked={fields.includes("title")}
              onChange={e =>
                setFields(prev =>
                  e.target.checked ? [...prev, "title"] : prev.filter(f => f !== "title")
                )
              }
            /> Заголовок
          </label>
          <label>
            <input
              type="checkbox"
              checked={fields.includes("description")}
              onChange={e =>
                setFields(prev =>
                  e.target.checked ? [...prev, "description"] : prev.filter(f => f !== "description")
                )
              }
            /> Описание
          </label>
          <label>
            <input
              type="checkbox"
              checked={fields.includes("tags")}
              onChange={e =>
                setFields(prev =>
                  e.target.checked ? [...prev, "tags"] : prev.filter(f => f !== "tags")
                )
              }
            /> Теги
          </label>
        </div>
      </div>

      {/* контент */}
      <div style={{ flex: 1, overflow: "hidden", padding: "12px", boxSizing: "border-box" }}>
        {page === "dashboard" && (
          <Dashboard tasks={filtered} setTasks={setTasks} cardSettings={cardSettings} />
        )}
        {page === "archive" && (
          <Archive tasks={filtered} setTasks={setTasks} returnTask={returnTask} cardSettings={cardSettings} />
        )}
        {page === "settings" && <Settings onUpdate={setCardSettings} />}
      </div>
    </div>
  );
};

export default App;
