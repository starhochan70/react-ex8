import React from "react";
import StudyItem from "./StudyItem";

export default function StudyList({ items, favoriteIds, onToggleFavorite }) {
  return (
    <ul style={{ padding: 0 }}>
      {items.map(item => (
        <StudyItem
          key={item.id}
          item={item}
          isFavorite={favoriteIds.includes(item.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </ul>
  );
}
