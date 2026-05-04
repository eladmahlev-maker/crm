// Button animation registry — used by editor UI and renderers.
// To use in a block: <a className={getButtonAnimClass(block.button_animation)} ...>

export const BUTTON_ANIMATIONS = [
  { id: 'none',      label: 'ללא',                      className: '' },
  { id: 'pulse',     label: 'פעימה (Pulse)',            className: 'wb-anim-pulse' },
  { id: 'glow',      label: 'אדווה זוהרת (Glow)',       className: 'wb-anim-glow' },
  { id: 'wobble',    label: 'נדנוד (Wobble)',           className: 'wb-anim-wobble' },
  { id: 'bounce',    label: 'קפיצה (Bounce)',           className: 'wb-anim-bounce' },
  { id: 'slide',     label: 'החלקה (Slide)',            className: 'wb-anim-slide' },
  { id: 'bg-expand', label: 'התפשטות רקע',              className: 'wb-anim-bg-expand' },
  { id: 'shake',     label: 'רטט (Shake)',              className: 'wb-anim-shake' },
  { id: 'shimmer',   label: 'נצנוץ (Shimmer)',          className: 'wb-anim-shimmer' },
];

export function getButtonAnimClass(id) {
  if (!id || id === 'none') return '';
  const found = BUTTON_ANIMATIONS.find(a => a.id === id);
  return found?.className || '';
}