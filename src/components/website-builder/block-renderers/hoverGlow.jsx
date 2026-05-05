// Helper: returns props (className + style) to apply hover glow to a card.
export function getHoverGlowProps(block) {
  if (!block?.enable_hover_glow) return { className: '', style: {} };
  const color = block.hover_glow_color || '#6366f1';
  const rgba = hexToRgba(color, 0.55);
  return {
    className: 'wb-hover-glow',
    style: { '--wb-hover-glow-color': rgba },
  };
}

function hexToRgba(hex, alpha = 1) {
  if (!hex || typeof hex !== 'string') return `rgba(99,102,241,${alpha})`;
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map(c => c + c).join('');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return `rgba(99,102,241,${alpha})`;
  return `rgba(${r},${g},${b},${alpha})`;
}