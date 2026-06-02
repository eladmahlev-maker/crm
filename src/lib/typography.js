// ════════════════════════════════════════════════════════════════
// Typography library — global + per-block override system
// ════════════════════════════════════════════════════════════════

// Wide font selection (Hebrew + English/Latin)
export const FONT_OPTIONS = [
  // Hebrew
  { value: 'Heebo', label: 'Heebo', lang: 'he', google: 'Heebo:wght@300;400;500;600;700;800;900' },
  { value: 'Assistant', label: 'Assistant', lang: 'he', google: 'Assistant:wght@300;400;500;600;700;800' },
  { value: 'Rubik', label: 'Rubik', lang: 'he', google: 'Rubik:wght@300;400;500;600;700;800;900' },
  { value: 'Open Sans Hebrew', label: 'Open Sans Hebrew', lang: 'he', google: 'Open+Sans:wght@300;400;500;600;700;800' },
  { value: 'Varela Round', label: 'Varela Round', lang: 'he', google: 'Varela+Round' },
  { value: 'Noto Sans Hebrew', label: 'Noto Sans Hebrew', lang: 'he', google: 'Noto+Sans+Hebrew:wght@300;400;500;600;700;800;900' },
  { value: 'Frank Ruhl Libre', label: 'Frank Ruhl Libre (סריף)', lang: 'he', google: 'Frank+Ruhl+Libre:wght@300;400;500;700;900' },
  { value: 'Suez One', label: 'Suez One (כותרות)', lang: 'he', google: 'Suez+One' },
  { value: 'Karantina', label: 'Karantina (תצוגה)', lang: 'he', google: 'Karantina:wght@300;400;700' },
  { value: 'Bellefair', label: 'Bellefair (אלגנטי)', lang: 'he', google: 'Bellefair' },
  { value: 'Secular One', label: 'Secular One', lang: 'he', google: 'Secular+One' },

  // English / Latin
  { value: 'Inter', label: 'Inter', lang: 'en', google: 'Inter:wght@300;400;500;600;700;800;900' },
  { value: 'Poppins', label: 'Poppins', lang: 'en', google: 'Poppins:wght@300;400;500;600;700;800;900' },
  { value: 'Montserrat', label: 'Montserrat', lang: 'en', google: 'Montserrat:wght@300;400;500;600;700;800;900' },
  { value: 'Roboto', label: 'Roboto', lang: 'en', google: 'Roboto:wght@300;400;500;700;900' },
  { value: 'Lato', label: 'Lato', lang: 'en', google: 'Lato:wght@300;400;700;900' },
  { value: 'Playfair Display', label: 'Playfair Display (סריף)', lang: 'en', google: 'Playfair+Display:wght@400;500;600;700;800;900' },
  { value: 'Merriweather', label: 'Merriweather (סריף)', lang: 'en', google: 'Merriweather:wght@300;400;700;900' },
  { value: 'Oswald', label: 'Oswald (תצוגה)', lang: 'en', google: 'Oswald:wght@300;400;500;600;700' },
  { value: 'Bebas Neue', label: 'Bebas Neue (תצוגה)', lang: 'en', google: 'Bebas+Neue' },
  { value: 'Raleway', label: 'Raleway', lang: 'en', google: 'Raleway:wght@300;400;500;600;700;800;900' },
  { value: 'Nunito', label: 'Nunito', lang: 'en', google: 'Nunito:wght@300;400;500;600;700;800;900' },
  { value: 'DM Sans', label: 'DM Sans', lang: 'en', google: 'DM+Sans:wght@400;500;700;900' },
];

// Text scale presets — affects ALL text proportionally
export const SCALE_OPTIONS = [
  { value: 'xs', label: 'קטן מאוד', factor: 0.85 },
  { value: 'sm', label: 'קטן',       factor: 0.92 },
  { value: 'md', label: 'רגיל',       factor: 1.0 },
  { value: 'lg', label: 'גדול',       factor: 1.12 },
  { value: 'xl', label: 'גדול מאוד', factor: 1.25 },
];

// Font weight options
export const WEIGHT_OPTIONS = [
  { value: 300, label: 'דק (300)' },
  { value: 400, label: 'רגיל (400)' },
  { value: 500, label: 'בינוני (500)' },
  { value: 600, label: 'חצי-מודגש (600)' },
  { value: 700, label: 'מודגש (700)' },
  { value: 800, label: 'מודגש מאוד (800)' },
  { value: 900, label: 'שחור (900)' },
];

// Letter spacing (tracking) options — values in em
export const LETTER_SPACING_OPTIONS = [
  { value: -0.05, label: 'צפוף מאוד' },
  { value: -0.025, label: 'צפוף' },
  { value: 0, label: 'רגיל' },
  { value: 0.025, label: 'מרווח' },
  { value: 0.05, label: 'מרווח מאוד' },
  { value: 0.1, label: 'רחב' },
  { value: 0.15, label: 'רחב מאוד' },
];

// Line height options — unitless multipliers
export const LINE_HEIGHT_OPTIONS = [
  { value: 1.0, label: 'צמוד מאוד (1.0)' },
  { value: 1.2, label: 'צמוד (1.2)' },
  { value: 1.4, label: 'רגיל (1.4)' },
  { value: 1.6, label: 'נוח (1.6)' },
  { value: 1.8, label: 'מרווח (1.8)' },
  { value: 2.0, label: 'מרווח מאוד (2.0)' },
];

// ────────────────────────────────────────────────────────────────
// Resolve typography for a block — global design + per-block overrides
// Returns: { font, scale, headingWeight, bodyWeight, scaleFactor, baseFont }
// ────────────────────────────────────────────────────────────────
export function resolveTypography(design = {}, block = {}) {
  const t = block.typography || {};

  const font = t.font || design.fontFamily || 'Heebo';
  const scaleKey = t.scale || design.textScale || 'md';
  const headingWeight = t.headingWeight ?? design.headingWeight ?? 900;
  const bodyWeight = t.bodyWeight ?? design.bodyWeight ?? 400;
  const letterSpacing = t.letterSpacing ?? design.letterSpacing ?? 0;
  const lineHeight = t.lineHeight ?? design.lineHeight ?? 1.4;

  const scaleFactor = SCALE_OPTIONS.find(s => s.value === scaleKey)?.factor || 1.0;

  return {
    font,
    scale: scaleKey,
    headingWeight,
    bodyWeight,
    letterSpacing,
    lineHeight,
    scaleFactor,
    baseFont: `'${font}', sans-serif`,
  };
}

// Multiply a CSS font-size value (px, rem, or clamp(...)) by the scale factor.
// Accepts numbers (treated as rem), strings with units, or clamp() expressions.
export function scaleFontSize(value, factor) {
  if (factor === 1) return value;
  if (typeof value === 'number') return `${value * factor}rem`;
  if (typeof value !== 'string') return value;

  // clamp(min, preferred, max) — scale all three
  if (value.startsWith('clamp(')) {
    return value.replace(/clamp\(([^)]+)\)/, (_, inner) => {
      const parts = inner.split(',').map(p => p.trim());
      const scaled = parts.map(p => {
        const m = p.match(/^([\d.]+)(rem|em|px|vw|vh|%)$/);
        if (!m) return p;
        return `${(parseFloat(m[1]) * factor).toFixed(3)}${m[2]}`;
      });
      return `clamp(${scaled.join(', ')})`;
    });
  }

  // Plain unit value
  const m = value.match(/^([\d.]+)(rem|em|px|vw|vh|%)$/);
  if (m) return `${(parseFloat(m[1]) * factor).toFixed(3)}${m[2]}`;
  return value;
}

// Build a CSS rule that applies letter-spacing & line-height to all text elements
// inside a scoped wrapper. Uses !important to override inline styles set by individual blocks.
// Returns an object suitable for <style>{css}</style>.
export function buildTypographySpacingCss(scope, letterSpacing, lineHeight) {
  const ls = letterSpacing !== undefined && letterSpacing !== null && letterSpacing !== 0
    ? `letter-spacing: ${letterSpacing}em !important;` : '';
  const lh = lineHeight !== undefined && lineHeight !== null && lineHeight !== 1.4
    ? `line-height: ${lineHeight} !important;` : '';
  if (!ls && !lh) return '';
  return `${scope} h1, ${scope} h2, ${scope} h3, ${scope} h4, ${scope} h5, ${scope} h6, ${scope} p, ${scope} span, ${scope} a, ${scope} li, ${scope} blockquote, ${scope} div { ${ls} ${lh} }`;
}

// Inject a Google Fonts link tag for the requested font (no-op if already present)
export function ensureFontLoaded(fontName) {
  if (typeof document === 'undefined') return;
  const opt = FONT_OPTIONS.find(f => f.value === fontName);
  if (!opt || !opt.google) return;
  const id = `font-${opt.value.replace(/\s+/g, '-')}`;
  if (document.getElementById(id)) return;

  const link = document.createElement('link');
  link.id = id;
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${opt.google}&display=swap`;
  document.head.appendChild(link);
}