import React, { memo } from "react";

function StudyItem({ item, isFavorite, onToggleFavorite }) {
  console.log(`${item.title} 렌더링`);

  return (
    <li style={{ listStyle: "none", padding: "15px 0", borderBottom: "1px dashed #ccc" }}>
      <h3 style={{ margin: "0 0 5px 0", fontSize: "1.3em" }}>{item.title}</h3>
      <p style={{ margin: "0 0 10px 0", color: "#444" }}>{item.desc}</p>
      <div style={{ fontSize: "0.9em", color: "#666", marginBottom: "10px" }}>
        분류: {item.category} / 난이도: {item.level}
      </div>
      <button onClick={() => onToggleFavorite(item.id)}>{isFavorite ? "★ 즐겨찾기 해제" : "☆ 즐겨찾기"}</button>
    </li>
  );
}

export default memo(StudyItem);
