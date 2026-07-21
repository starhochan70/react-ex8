import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import "./App.css";
import reactData from "./data/data.json";
import SearchForm from "./components/SearchForm";
import CategoryFilter from "./components/CategoryFilter";
import StudySummary from "./components/StudySummary";
import StudyList from "./components/StudyList";

function App() {
  const renderCount = useRef(0);
  renderCount.current += 1;

  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("all");
  const [favoriteOnly, setFavoriteOnly] = useState(false);
  const [level, setLevel] = useState("all");

  const [favoriteIds, setFavoriteIds] = useState([]);

  const prevKeywordRef = useRef("");
  useEffect(() => {
    prevKeywordRef.current = keyword;
  }, [keyword]);

  const searchInputRef = useRef(null);
  useEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  const handleFocusSearch = useCallback(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  const filteredData = useMemo(() => {
    return reactData.filter(item => {
      const matchesKeyword = item.title.toLowerCase().includes(keyword.toLowerCase());

      const matchesCategory = category === "all" || item.category === category;

      const matchesFavorite = !favoriteOnly || favoriteIds.includes(item.id);

      const matchesLevel = level === "all" || item.level === level;

      return matchesKeyword && matchesCategory && matchesFavorite && matchesLevel;
    });
  }, [keyword, category, favoriteOnly, favoriteIds, level]);

  const summary = useMemo(() => {
    return {
      total: reactData.length,
      visible: filteredData.length,
      favorite: favoriteIds.length,
    };
  }, [filteredData, favoriteIds]);

  const handleToggleFavorite = useCallback(id => {
    setFavoriteIds(prev => (prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id]));
  }, []);

  const handleReset = useCallback(() => {
    setKeyword("");
    setCategory("all");
    setFavoriteOnly(false);
    setLevel("all");
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  return (
    <div className="app-container">
      <h1>React Basic Review Mission 8</h1>
      <h2>React Hooks 학습 목록 관리</h2>

      <SearchForm
        keyword={keyword}
        setKeyword={setKeyword}
        searchInputRef={searchInputRef}
        onFocusSearch={handleFocusSearch}
      />

      <div className="keyword-history">
        <p>현재 검색어: {keyword || "(없음)"}</p>
        <p>이전 검색어: {prevKeywordRef.current || "(없음)"}</p>
      </div>

      <CategoryFilter
        currentCategory={category}
        onSelectCategory={setCategory}
        currentLevel={level}
        onSelectLevel={setLevel}
      />

      <div className="control-buttons">
        <button onClick={() => setFavoriteOnly(prev => !prev)}>
          {favoriteOnly ? "전체 항목 보기" : "즐겨찾기만 보기"}
        </button>
        <button onClick={handleReset} className="reset-btn">
          초기화
        </button>
      </div>

      <StudySummary summary={summary} renderCount={renderCount.current} />

      <hr />

      {filteredData.length === 0 ? (
        <p className="no-result">조건에 맞는 학습 항목이 없습니다.</p>
      ) : (
        <StudyList items={filteredData} favoriteIds={favoriteIds} onToggleFavorite={handleToggleFavorite} />
      )}
    </div>
  );
}

export default App;
