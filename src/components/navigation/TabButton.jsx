import { memo } from "react";

export const TabButton = memo(function TabButton({ label, isActive, onClick }) {
  return (
    <button
      role="tab"
      aria-selected={isActive}
      className={`results-tab ${isActive ? "results-tab--active" : ""}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
});