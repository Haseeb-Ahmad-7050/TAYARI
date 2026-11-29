import { memo } from "react";

export const StatCard = memo(function StatCard({ stat, primary }) {
  if (!stat) return null;

  const hasIcon = Boolean(stat.icon);

  return (
    <div className={`stat-card ${hasIcon ? "stat-card--with-icon" : "stat-card--simple"} ${primary ? "stat-card--primary" : ""}`}>
      {hasIcon && stat.icon && (
        <div className="stat-card__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {stat.icon}
          </svg>
        </div>
      )}
      <div className="stat-card__content">
        <span className="stat-card__label">{stat.label}</span>
        <div className="stat-card__value-row">
          <span className={`stat-card__value ${stat.valueTone ? "tone-" + stat.valueTone : ""}`}>
            {stat.value}
          </span>
          {stat.subValue && <span className="stat-card__subvalue">{stat.subValue}</span>}
        </div>
      </div>
    </div>
  );
});