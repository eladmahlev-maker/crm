import { useEffect, useRef } from 'react';

/**
 * PremiumEffectsWrapper — wraps every block with system-level premium effects:
 *
 * 1. Scroll-reveal (Intersection Observer fades the block in as you scroll to it)
 * 2. Cursor-following spotlight on dark blocks
 * 3. Premium hover-lift on all .wb-card / [data-hover] descendants
 * 4. Smooth image zoom on hover (.wb-zoom)
 * 5. Animated gradient borders for highlighted cards
 *
 * The effects are CSS-driven so they apply to existing AND future blocks without
 * touching individual block renderers. Inject once globally.
 */

let injected = false;

function injectPremiumStyles() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
    /* ─── Scroll Reveal ─── */
    .wb-reveal {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
      will-change: opacity, transform;
    }
    .wb-reveal.wb-revealed {
      opacity: 1;
      transform: translateY(0);
    }

    /* ─── Cursor Spotlight (for dark sections) ─── */
    .wb-spotlight {
      position: relative;
    }
    .wb-spotlight::before {
      content: '';
      position: absolute;
      inset: 0;
      pointer-events: none;
      background: radial-gradient(
        600px circle at var(--wb-mx, 50%) var(--wb-my, 50%),
        rgba(255,255,255,0.06),
        transparent 40%
      );
      opacity: 0;
      transition: opacity 0.4s ease;
      z-index: 0;
    }
    .wb-spotlight:hover::before { opacity: 1; }
    .wb-spotlight > * { position: relative; z-index: 1; }

    /* ─── Premium hover lift on any card / interactive element ─── */
    .wb-reveal [class*="card"]:not(button):not(a),
    .wb-reveal [data-hover-lift] {
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                  box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                  border-color 0.3s ease;
    }
    .wb-reveal [class*="card"]:not(button):not(a):hover,
    .wb-reveal [data-hover-lift]:hover {
      transform: translateY(-6px);
    }

    /* ─── Image zoom on hover for any <img> inside an overflow-hidden parent ─── */
    .wb-reveal img {
      transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .wb-reveal [style*="overflow: hidden"]:hover img,
    .wb-reveal [style*="overflow:hidden"]:hover img,
    .wb-reveal .wb-zoom-parent:hover img {
      transform: scale(1.05);
    }

    /* ─── Premium button micro-interaction (subtle glow + lift) ─── */
    .wb-reveal a[href], .wb-reveal button {
      transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),
                  box-shadow 0.3s ease,
                  filter 0.25s ease;
    }
    .wb-reveal a[href]:hover, .wb-reveal button:hover {
      transform: translateY(-2px);
      filter: brightness(1.05);
    }
    .wb-reveal a[href]:active, .wb-reveal button:active {
      transform: translateY(0);
    }

    /* ─── Animated shimmer for highlighted/featured items ─── */
    @keyframes wb-shimmer-border {
      0%, 100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
    }
    .wb-shimmer-border {
      position: relative;
    }
    .wb-shimmer-border::after {
      content: '';
      position: absolute;
      inset: -1px;
      border-radius: inherit;
      padding: 1px;
      background: linear-gradient(
        90deg,
        transparent,
        rgba(99,102,241,0.6),
        rgba(236,72,153,0.6),
        transparent
      );
      background-size: 200% 100%;
      animation: wb-shimmer-border 3s linear infinite;
      -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      pointer-events: none;
    }

    /* ─── Smooth focus rings (accessibility + premium feel) ─── */
    .wb-reveal a:focus-visible, .wb-reveal button:focus-visible {
      outline: 2px solid rgba(99,102,241,0.6);
      outline-offset: 3px;
      border-radius: 8px;
    }

    /* ─── Respect reduced motion ─── */
    @media (prefers-reduced-motion: reduce) {
      .wb-reveal {
        opacity: 1;
        transform: none;
        transition: none;
      }
      .wb-reveal *, .wb-reveal *::before, .wb-reveal *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
      }
    }
  `;
  const style = document.createElement('style');
  style.setAttribute('data-wb-premium', '');
  style.textContent = css;
  document.head.appendChild(style);
}

// Detect if a block uses a dark background (to apply cursor spotlight)
function isDarkBlock(block, design) {
  if (!block) return false;
  const darkVariants = ['dark', 'animated', 'gradient_mesh', 'split_dark', 'image_overlay', 'video', 'dark_glass', 'dark_cards', 'dark_grid', 'dark_glow', 'dark_premium', 'icons_dark'];
  if (darkVariants.includes(block.variant)) return true;
  const bg = (design?.bgColor || '').toLowerCase();
  if (bg.startsWith('#0') || bg.startsWith('#1') || bg === '#000' || bg === '#000000') return true;
  return false;
}

export default function PremiumEffectsWrapper({ children, block, design, isEditing }) {
  const ref = useRef(null);

  useEffect(() => {
    injectPremiumStyles();
    if (!ref.current) return;

    // Scroll reveal
    const el = ref.current;
    if (isEditing) {
      el.classList.add('wb-revealed');
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('wb-revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }
  }, [isEditing]);

  // Cursor spotlight tracking (only for dark blocks)
  const dark = isDarkBlock(block, design);
  const handleMouseMove = dark
    ? (e) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--wb-mx', `${e.clientX - rect.left}px`);
        el.style.setProperty('--wb-my', `${e.clientY - rect.top}px`);
      }
    : undefined;

  const classes = ['wb-reveal'];
  if (dark) classes.push('wb-spotlight');

  return (
    <div ref={ref} className={classes.join(' ')} onMouseMove={handleMouseMove}>
      {children}
    </div>
  );
}