// Shared animation utilities for block renderers
// Injects global keyframes/CSS once per page load.

let injected = false;

export function injectBlockAnimations() {
  if (injected || typeof document === 'undefined') return;
  injected = true;

  const style = document.createElement('style');
  style.setAttribute('data-wb-animations', 'true');
  style.textContent = `
    @keyframes wb-fade-up {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes wb-scale-in {
      from { opacity: 0; transform: scale(0.94); }
      to   { opacity: 1; transform: scale(1); }
    }
    @keyframes wb-orb-float {
      0%, 100% { transform: translate(0, 0) scale(1); }
      33%      { transform: translate(20px, -30px) scale(1.08); }
      66%      { transform: translate(-15px, 20px) scale(0.95); }
    }
    @keyframes wb-shine {
      0%   { transform: translateX(-100%); }
      100% { transform: translateX(200%); }
    }

    .wb-fade-up { animation: wb-fade-up 0.7s ease-out both; }
    .wb-scale-in { animation: wb-scale-in 0.6s ease-out both; }

    .wb-card-hover { transition: transform 0.3s ease, box-shadow 0.3s ease; }
    .wb-card-hover:hover { transform: translateY(-6px); }

    .wb-glow-card { position: relative; }
    .wb-glow-card::before {
      content: '';
      position: absolute;
      inset: -1px;
      border-radius: inherit;
      background: radial-gradient(circle at 50% 0%, var(--wb-glow, rgba(99,102,241,0.4)), transparent 70%);
      opacity: 0;
      transition: opacity 0.3s ease;
      pointer-events: none;
      z-index: -1;
    }
    .wb-glow-card:hover::before { opacity: 1; }

    .wb-shine-button {
      position: relative;
      overflow: hidden;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .wb-shine-button:hover { transform: translateY(-2px); }
    .wb-shine-button::after {
      content: '';
      position: absolute;
      top: 0; left: 0;
      width: 50%; height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
      transform: translateX(-100%);
    }
    .wb-shine-button:hover::after { animation: wb-shine 0.8s ease-out; }

    .wb-grid-bg {
      background-image:
        linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
      background-size: 40px 40px;
    }
  `;
  document.head.appendChild(style);
}

// Floating colored orbs for dark/glass backgrounds
export function FloatingOrbs({ accent = '#6366f1', count = 3 }) {
  const orbs = Array.from({ length: count }).map((_, i) => {
    const positions = [
      { top: '10%', left: '8%', size: 320, delay: '0s' },
      { bottom: '15%', right: '10%', size: 280, delay: '2s' },
      { top: '50%', left: '55%', size: 240, delay: '4s' },
      { top: '20%', right: '30%', size: 200, delay: '1s' },
    ];
    const p = positions[i % positions.length];
    return (
      <div key={i} style={{
        position: 'absolute',
        width: p.size, height: p.size,
        borderRadius: '50%',
        background: accent,
        filter: 'blur(80px)',
        opacity: 0.25,
        animation: `wb-orb-float 12s ease-in-out infinite`,
        animationDelay: p.delay,
        pointerEvents: 'none',
        ...p,
      }} />
    );
  });
  return <>{orbs}</>;
}