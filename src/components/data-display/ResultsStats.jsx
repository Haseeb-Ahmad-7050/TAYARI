import { memo } from "react";
import { StatCard } from "./StatCard.jsx";

export const ResultsStats = memo(function ResultsStats({ stats }) {
  return (
    <div className="results-stats">
      <StatCard stat={{ value: `${stats.correct}/${stats.total}`, label: "Correct" }} primary />
      <StatCard stat={{ value: Object.keys(stats.bySubject).length, label: "Subjects" }} />
      <StatCard stat={{ value: Object.keys(stats.byDifficulty).length, label: "Difficulties" }} />
    </div>
  );
});