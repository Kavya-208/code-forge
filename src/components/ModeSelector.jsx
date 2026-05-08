import { useState } from "react";

const MODES = [
  { id: "Beginner", icon: "🌱", desc: "Simple words, no jargon" },
  { id: "Intermediate", icon: "⚡", desc: "Concepts & patterns" },
  { id: "Expert", icon: "🔬", desc: "Deep technical detail" },
];

export default function ModeSelector({ selected, onChange }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <label style={{ fontSize: "0.7rem", color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700 }}>
        Explanation Level
      </label>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
        {MODES.map((mode) => (
          <button
            key={mode.id}
            onClick={() => onChange(mode.id)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "4px",
              padding: "12px 8px",
              background: selected === mode.id ? "rgba(0,229,160,0.07)" : "#13161e",
              border: selected === mode.id ? "1px solid #00e5a0" : "1px solid #252a38",
              borderRadius: "10px",
              cursor: "pointer",
              fontFamily: "monospace",
            }}
          >
            <span style={{ fontSize: "1.3rem" }}>{mode.icon}</span>
            <span style={{ fontWeight: 700, fontSize: "0.78rem", color: "#e8eaf0" }}>{mode.id}</span>
            <span style={{ fontSize: "0.65rem", color: "#6b7280", textAlign: "center" }}>{mode.desc}</span>
          </button>
        ))}
      </div>
    </div>
  );
}