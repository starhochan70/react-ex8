import React from "react";

export default function StudySummary({ summary, renderCount }) {
  return (
    <div className="summary-container" style={{ margin: "15px 0", lineHeight: "1.6" }}>
      <div>전체 항목: {summary.total}개</div>
      <div>현재 표시: {summary.visible}개</div>
      <div>즐겨찾기: {summary.favorite}개</div>
      <p style={{ color: "blue", fontWeight: "bold" }}>App 렌더링 횟수: {renderCount}회</p>
    </div>
  );
}
