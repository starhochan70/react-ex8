import React from "react";

export default function SearchForm({ keyword, setKeyword, searchInputRef, onFocusSearch }) {
  return (
    <div className="search-form" style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
      <input
        ref={searchInputRef}
        type="text"
        value={keyword}
        onChange={e => setKeyword(e.target.value)}
        placeholder="학습 항목 검색"
        style={{ flex: 1, padding: "10px" }}
      />
      <button onClick={onFocusSearch}>검색창으로 이동</button>
    </div>
  );
}
