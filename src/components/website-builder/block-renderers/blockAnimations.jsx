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

    /* ─── Hover Glow — colored aura on card hover ─── */
    .wb-hover-glow {
      position: relative;
      transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
    }
    .wb-hover-glow::after {
      content: '';
      position: absolute;
      inset: -2px;
      border-radius: inherit;
      background: radial-gradient(circle at 50% 50%, var(--wb-hover-glow-color, rgba(99,102,241,0.55)), transparent 70%);
      opacity: 0;
      transition: opacity 0.4s ease;
      pointer-events: none;
      z-index: -1;
      filter: blur(20px);
    }
    .wb-hover-glow:hover {
      transform: translateY(-6px);
      box-shadow: 0 20px 60px var(--wb-hover-glow-color, rgba(99,102,241,0.45));
    }
    .wb-hover-glow:hover::after { opacity: 1; }

    /* ─── Button animations (selectable per CTA) ─── */
    @keyframes wb-btn-pulse {
      0%, 100% { transform: scale(1); }
      50%      { transform: scale(1.05); }
    }
    @keyframes wb-btn-glow {
      0%, 100% { box-shadow: 0 0 0 0 var(--wb-btn-glow, rgba(99,102,241,0.6)); }
      50%      { box-shadow: 0 0 0 12px transparent; }
    }
    @keyframes wb-btn-wobble {
      0%, 100%   { transform: rotate(0); }
      15%        { transform: rotate(-3deg); }
      30%        { transform: rotate(2deg); }
      45%        { transform: rotate(-2deg); }
      60%        { transform: rotate(1deg); }
      75%        { transform: rotate(-1deg); }
    }
    @keyframes wb-btn-bounce {
      0%, 100% { transform: translateY(0); }
      50%      { transform: translateY(-8px); }
    }
    @keyframes wb-btn-shake {
      0%, 100% { transform: translateX(0); }
      25%      { transform: translateX(-3px); }
      75%      { transform: translateX(3px); }
    }
    @keyframes wb-btn-shine-loop {
      0%   { background-position: -200% center; }
      100% { background-position: 200% center; }
    }

    /* Pulse — gentle scale */
    .wb-anim-pulse { animation: wb-btn-pulse 2s ease-in-out infinite; }

    /* Glow ripple — pulsing colored glow */
    .wb-anim-glow { animation: wb-btn-glow 2s ease-out infinite; }

    /* Wobble — slight rotation, on hover */
    .wb-anim-wobble:hover { animation: wb-btn-wobble 0.6s ease-in-out; }

    /* Bounce — jumps on hover */
    .wb-anim-bounce:hover { animation: wb-btn-bounce 0.5s ease-out; }

    /* Slide — slides text content right on hover */
    .wb-anim-slide { transition: padding 0.3s ease; }
    .wb-anim-slide:hover { padding-left: 2.5rem !important; padding-right: 1.25rem !important; }

    /* Background expand — fills bg from bottom */
    .wb-anim-bg-expand { position: relative; overflow: hidden; z-index: 0; }
    .wb-anim-bg-expand::before {
      content: '';
      position: absolute; left: 0; right: 0; bottom: 0;
      height: 0; background: rgba(0,0,0,0.2);
      transition: height 0.35s ease;
      z-index: -1;
    }
    .wb-anim-bg-expand:hover::before { height: 100%; }

    /* Shake — rapid horizontal shake on hover */
    .wb-anim-shake:hover { animation: wb-btn-shake 0.4s ease-in-out 2; }

    /* Shimmer — endless gradient shimmer */
    .wb-anim-shimmer {
      background-size: 200% auto !important;
      animation: wb-btn-shine-loop 3s linear infinite;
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