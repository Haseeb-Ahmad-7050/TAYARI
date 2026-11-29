import { memo, useMemo, useState, useCallback } from "react";

/**
 * Virtualized list component for rendering large lists efficiently.
 * Only renders visible items plus a small buffer.
 */
export const VirtualList = memo(function VirtualList({
  items,
  itemHeight = 120,
  windowHeight = 600,
  overscan = 3,
  renderItem,
  containerStyle = {},
  itemStyle = {},
}) {
  const [scrollTop, setScrollTop] = useState(0);

  const visibleRange = useMemo(() => {
    const start = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
    const end = Math.min(items.length, Math.ceil((scrollTop + windowHeight) / itemHeight) + overscan);
    return { start, end };
  }, [scrollTop, itemHeight, windowHeight, overscan, items.length]);

  const handleScroll = useCallback((e) => {
    setScrollTop(e.target.scrollTop);
  }, []);

  const totalHeight = items.length * itemHeight;
  const offsetY = visibleRange.start * itemHeight;

  return (
    <div
      style={{
        height: windowHeight,
        overflowY: "auto",
        ...containerStyle,
      }}
      onScroll={handleScroll}
    >
      <div style={{ height: totalHeight, position: "relative" }}>
        <div
          style={{
            transform: `translateY(${offsetY}px)`,
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
          }}
        >
          {items.slice(visibleRange.start, visibleRange.end).map((item, index) => (
            <div
              key={index + visibleRange.start}
              style={{
                height: itemHeight,
                ...itemStyle,
              }}
            >
              {renderItem(item, index + visibleRange.start)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});