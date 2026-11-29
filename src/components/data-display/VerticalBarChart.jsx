import { memo } from "react";

const Y_TICKS = [100, 75, 50, 25, 0];

/**
 * Clean vertical bar chart with Y-axis scale ticks and horizontal gridlines.
 */
export const VerticalBarChart = memo(function VerticalBarChart({
  data,
  ariaLabel = "Performance bar chart",
  accentColor = "var(--color-primary)",
}) {
  if (!data?.length) return null;

  const minPct = Math.min(...data.map((d) => Number(d.pct) || 0));

  return (
    <div className="vchart" role="img" aria-label={ariaLabel}>
      <div className="vchart__body">
        <div className="vchart__ticks" aria-hidden="true">
          {Y_TICKS.map((tick) => (
            <span key={tick} className="vchart__tick">
              {tick}%
            </span>
          ))}
        </div>

        <div className="vchart__canvas">
          <div className="vchart__gridlines" aria-hidden="true">
            {Y_TICKS.map((tick) => (
              <div key={tick} className="vchart__gridline" />
            ))}
          </div>

          <div className="vchart__bars">
            {data.map((item) => {
              const pct = Math.max(0, Math.min(100, Number(item.pct) || 0));
              const isWeakest = pct === minPct && data.length > 1;
              const barColor = item.color || (isWeakest ? "var(--color-warning)" : accentColor);

              return (
                <div key={item.label} className="vchart__col">
                  <div className="vchart__bar-area">
                    <span className="vchart__value">{pct}%</span>
                    <div
                      className={`vchart__bar${isWeakest ? " vchart__bar--weak" : ""}`}
                      style={{ height: `${Math.max(pct, 2)}%`, "--bar-color": barColor }}
                      title={`${item.label}: ${pct}%`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="vchart__labels">
        {data.map((item) => (
          <span key={item.label} className="vchart__label" title={item.label}>
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
});
