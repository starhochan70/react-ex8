import React from "react";

export default function CategoryFilter({ currentCategory, onSelectCategory, currentLevel, onSelectLevel }) {
  const categories = ["all", "concept", "library", "hook"];
  const levels = ["all", "basic", "intermediate"];

  return (
    <div className="filter-container" style={{ marginBottom: "15px" }}>
      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            style={{ fontWeight: currentCategory === cat ? "bold" : "normal" }}
          >
            {cat === "all" ? "전체" : cat}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        {levels.map(lvl => (
          <button
            key={lvl}
            onClick={() => onSelectLevel(lvl)}
            style={{
              fontWeight: currentLevel === lvl ? "bold" : "normal",
              backgroundColor: "#f0f0f0",
            }}
          >
            {lvl === "all" ? "전체 난이도" : lvl}
          </button>
        ))}
      </div>
    </div>
  );
}
