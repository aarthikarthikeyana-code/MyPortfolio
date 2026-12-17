import React, { useRef } from 'react';

/**
 * 21st.dev-inspired Botanical Spotlight Card.
 * Tracks pointer position via CSS variables (zero React re-renders per frame)
 * to cast a subtle warm lamp / moss glow across the card surface & border.
 */
export default function BotanicalSpotlightCard({
  children,
  className = '',
  style,
  as: Tag = 'div',
  ...rest
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--sx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--sy', `${e.clientY - rect.top}px`);
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMove}
      className={`botanical-spot-card ${className}`}
      style={style}
      {...rest}
    >
      <div className="botanical-spot-glow" aria-hidden="true" />
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
}
