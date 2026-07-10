import React, { useState } from "react";

interface CardSettings {
  backgroundColor: string;
  padding: number;
  titleSize: number;
  descriptionSize: number;
}

interface Props {
  onUpdate: (settings: CardSettings) => void; // колбэк для App
}

const Settings: React.FC<Props> = ({ onUpdate }) => {
  const [settings, setSettings] = useState<CardSettings>(() => {
    const saved = localStorage.getItem("cardSettings");
    return saved
      ? JSON.parse(saved)
      : {
          backgroundColor: "#ffffff",
          padding: 10,
          titleSize: 16,
          descriptionSize: 14,
        };
  });

  const saveSettings = () => {
    localStorage.setItem("cardSettings", JSON.stringify(settings));
    onUpdate(settings); // обновляем App
    alert("Настройки сохранены и будут применяться к новым заметкам!");
  };

  const inputStyle: React.CSSProperties = {
    marginLeft: "10px",
    padding: "6px 8px",
    borderRadius: "6px",
    border: "2px solid #4CAF50",
    outline: "none"
  };

  const buttonStyle: React.CSSProperties = {
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "6px",
    padding: "8px 16px",
    cursor: "pointer",
    fontWeight: "bold",
    boxShadow: "0 4px 6px rgba(0,0,0,0.2)"
  };

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "sans-serif",
        maxWidth: "500px",
        backgroundColor: "#fff",
        borderRadius: "10px",
        boxShadow: "0 6px 12px rgba(0,0,0,0.2)"
      }}
    >
      <h2 style={{ margin: 0, color: "#2e7d32" }}>Настройки карточек (шаблон)</h2>

      <div style={{ marginBottom: "12px" }}>
        <label>Цвет фона:</label>
        <input
          type="color"
          value={settings.backgroundColor}
          onChange={e => setSettings({ ...settings, backgroundColor: e.target.value })}
          style={{ marginLeft: "10px", cursor: "pointer" }}
        />
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label>Внутренний отступ:</label>
        <input
          type="number"
          value={settings.padding}
          onChange={e => setSettings({ ...settings, padding: Number(e.target.value) })}
          style={inputStyle}
        /> px
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label>Размер текста заголовка:</label>
        <input
          type="number"
          value={settings.titleSize}
          onChange={e => setSettings({ ...settings, titleSize: Number(e.target.value) })}
          style={inputStyle}
        /> px
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label>Размер текста описания:</label>
        <input
          type="number"
          value={settings.descriptionSize}
          onChange={e => setSettings({ ...settings, descriptionSize: Number(e.target.value) })}
          style={inputStyle}
        /> px
      </div>

      <div style={{ marginTop: "20px" }}>
        <button style={buttonStyle} onClick={saveSettings}>Сохранить</button>
      </div>

      <h3 style={{ marginTop: "20px" }}>Предпросмотр</h3>
      <div
        style={{
          border: "1px solid #ccc",
          backgroundColor: settings.backgroundColor,
          padding: settings.padding,
          width: "220px",
          borderRadius: "8px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)"
        }}
      >
        <h3 style={{ fontSize: settings.titleSize, margin: "0 0 8px 0" }}>Заголовок</h3>
        <p style={{ fontSize: settings.descriptionSize, margin: 0 }}>Описание карточки...</p>
      </div>
    </div>
  );
};

export default Settings;
