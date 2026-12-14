import React from 'react';
import './OrbitingCircles.css';

export default function OrbitingCircles({ items, reverse = false, duration = 30, radius }) {
  return (
    <div className="orbit-ring" style={{ '--orbit-radius': radius }} aria-hidden="true">
      {items.map((item, index) => (
        <div
          className={`orbit-item${reverse ? ' orbit-item--reverse' : ''}`}
          key={item.name}
          style={{
            '--orbit-angle': `${(360 / items.length) * index}deg`,
            '--orbit-duration': `${duration}s`
          }}
          title={item.name}
        >
          <span className="orbit-badge" style={{ color: item.icon ? `#${item.icon.hex}` : item.color }}>
            {item.icon ? (
              <svg viewBox="0 0 24 24" role="presentation">
                <path d={item.icon.path} fill="currentColor" />
              </svg>
            ) : (
              <span className="orbit-fallback">{item.short}</span>
            )}
          </span>
        </div>
      ))}
    </div>
  );
}
