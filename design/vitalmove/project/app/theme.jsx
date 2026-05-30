// theme.jsx — VitalMove design tokens, icons, and shared UI atoms.
// Everything is attached to window.VM so other babel files can read it at render time.

const VM = (window.VM = window.VM || {});
VM.Ctx = VM.Ctx || React.createContext(null);

// ───────────────────────────────────────────── palettes
const NEUTRALS = {
  chaleur: {
    bg: '#F3ECE2', bgTop: '#F8F2EA',
    surface: '#FEFBF6', surfaceAlt: '#F4EADD', surfaceSunk: '#EFE4D6',
    text: '#3A332C', textMuted: '#8B8073', textFaint: '#B7AC9D',
    border: 'rgba(58,51,44,0.08)', borderStrong: 'rgba(58,51,44,0.14)',
    shadow: '0 18px 40px -20px rgba(120,86,54,0.30)',
    shadowSoft: '0 8px 24px -14px rgba(120,86,54,0.22)',
    scrim: 'rgba(58,46,36,0.42)',
  },
  serenite: {
    bg: '#E8EEE9', bgTop: '#EEF3EE',
    surface: '#FBFDFA', surfaceAlt: '#DFE8E0', surfaceSunk: '#D8E2DA',
    text: '#2C3732', textMuted: '#74837A', textFaint: '#A3B0A7',
    border: 'rgba(44,55,50,0.08)', borderStrong: 'rgba(44,55,50,0.14)',
    shadow: '0 18px 40px -20px rgba(56,86,68,0.28)',
    shadowSoft: '0 8px 24px -14px rgba(56,86,68,0.20)',
    scrim: 'rgba(34,48,40,0.42)',
  },
};

const ACCENTS = {
  terracotta: { primary: '#C07E59', deep: '#A5663E', soft: '#EBD9CA', faint: '#F4E9DD', on: '#FFFFFF' },
  sauge:      { primary: '#6E9C84', deep: '#547D66', soft: '#D4E2D9', faint: '#E5EEE7', on: '#FFFFFF' },
  lavande:    { primary: '#9085B6', deep: '#71649C', soft: '#E1DBEE', faint: '#EDE9F3', on: '#FFFFFF' },
  ciel:       { primary: '#6E93B9', deep: '#54789F', soft: '#D8E3ED', faint: '#E8EEF4', on: '#FFFFFF' },
};

const GOOD = { color: '#86A47E', soft: '#DCE6D6' }; // soft sage, success/progress

VM.makeTheme = function makeTheme(t) {
  const n = NEUTRALS[t.direction] || NEUTRALS.chaleur;
  const a = ACCENTS[t.accent] || ACCENTS.terracotta;
  const scaleMap = { standard: 0.92, confort: 1.0, grand: 1.12 };
  const scale = scaleMap[t.textSize] || 1.0;
  const fs = (px) => Math.round(px * scale * 10) / 10;
  const fonts = {
    display: t.font === 'sans' ? "'Hanken Grotesk', system-ui, sans-serif" : "'Newsreader', Georgia, serif",
    body: "'Hanken Grotesk', system-ui, sans-serif",
  };
  return { ...n, ...a, good: GOOD.color, goodSoft: GOOD.soft, scale, fs, fonts, dir: t.direction, accentName: t.accent };
};

// ───────────────────────────────────────────── icons
const P = (d, extra = {}) => ({ d, ...extra });
const ICONS = {
  home:        [P('M4 11.2 12 4l8 7.2'), P('M6.2 9.6V20h11.6V9.6'), P('M10 20v-4.8h4V20')],
  dumbbell:    [P('M6.5 8.5v7'), P('M3.5 10.2v3.6'), P('M17.5 8.5v7'), P('M20.5 10.2v3.6'), P('M6.5 12h11')],
  trend:       [P('M3 17l5.5-5.5 3.5 3 8-8'), P('M16 6.5h4v4')],
  user:        [P('M12 12.2a3.8 3.8 0 100-7.6 3.8 3.8 0 000 7.6z'), P('M5 20c0.6-3.8 3.6-6 7-6s6.4 2.2 7 6')],
  play:        [P('M8 5.2 19 12 8 18.8z', { fill: true })],
  pause:       [P('M9 5v14', { cap: 'round' }), P('M15 5v14', { cap: 'round' })],
  check:       [P('M5 12.5 9.5 17 19 7')],
  chevronR:    [P('M9.5 5.5 16 12l-6.5 6.5')],
  chevronL:    [P('M14.5 5.5 8 12l6.5 6.5')],
  chevronD:    [P('M5.5 9.5 12 16l6.5-6.5')],
  bell:        [P('M6 10a6 6 0 0112 0c0 6 2.5 6 2.5 8.5h-17C3.5 16 6 16 6 10z'), P('M10 21.5a2.2 2.2 0 004 0')],
  pill:        [P('M9.5 14.5l5-5a3.5 3.5 0 015 5l-5 5a3.5 3.5 0 01-5-5z'), P('M12 12l5 5')],
  phone:       [P('M5.5 4h3l1.8 4.5-2.2 1.4a13 13 0 005.9 5.9l1.4-2.2L20 19.5v3c0 .9-.8 1.6-1.7 1.5A17.5 17.5 0 014 6.7C3.9 5.8 4.6 5 5.5 5z')],
  heart:       [P('M12 20.5s-7.5-4.8-9.7-9.4A5.2 5.2 0 0112 5.3a5.2 5.2 0 019.7 5.8C19.5 15.7 12 20.5 12 20.5z', { fill: true })],
  clock:       [P('M12 21a9 9 0 100-18 9 9 0 000 18z'), P('M12 7.5V12l3 2')],
  flame:       [P('M12 3.2c2.8 3.6 4.8 5.8 4.8 8.8a4.8 4.8 0 11-9.6 0c0-1.1.4-2 1.2-3 .9 1.2 2 1.1 2-1 0-1.9.4-3.3 1.6-4.8z', { fill: true })],
  calendar:    [P('M4.5 6.5h15v13h-15z'), P('M4.5 10.5h15'), P('M8.5 4v3'), P('M15.5 4v3')],
  plus:        [P('M12 5.5v13'), P('M5.5 12h13')],
  x:           [P('M6.5 6.5l11 11'), P('M17.5 6.5l-11 11')],
  arrowR:      [P('M5 12h13'), P('M12.5 6.5 18 12l-5.5 5.5')],
  sliders:     [P('M4 8h9'), P('M17 8h3'), P('M4 16h3'), P('M11 16h9'), P('M15 6v4'), P('M7 14v4')],
  shield:      [P('M12 3.2l7 2.6v5.7c0 4.8-3.4 7.6-7 8.8-3.6-1.2-7-4-7-8.8V5.8z')],
  sparkle:     [P('M12 4l1.6 4.8L18 10.4l-4.4 1.6L12 17l-1.6-5L6 10.4l4.4-1.6z', { fill: true })],
  chat:        [P('M4.5 5.5h15v10h-9.5l-5.5 4.5z')],
  video:       [P('M3.5 7.5h11v9h-11z'), P('M14.5 10.5 20 7.5v9l-5.5-3')],
  star:        [P('M12 4l2.3 4.9 5.2.7-3.8 3.6.9 5.2L12 16.4 7.4 18.4l.9-5.2L4.5 9.6l5.2-.7z', { fill: true })],
  refresh:     [P('M19 6.5A8 8 0 105 12'), P('M19 4v3.5h-3.5')],
  leaf:        [P('M5 19c0-8 6-13 14-13 0 8-6 13-14 13z'), P('M5 19c3-4 5.5-6 9-8')],
};

VM.Icon = function Icon({ name, size = 24, color = 'currentColor', stroke = 2 }) {
  const paths = ICONS[name];
  if (!paths) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'block', flexShrink: 0 }}>
      {paths.map((p, i) => p.fill
        ? <path key={i} d={p.d} fill={color} />
        : <path key={i} d={p.d} stroke={color} strokeWidth={stroke} strokeLinecap={p.cap || 'round'} strokeLinejoin="round" />
      )}
    </svg>
  );
};

// ───────────────────────────────────────────── atoms
VM.Card = function Card({ children, style = {}, onClick, raised = true, sunk = false, padded = true }) {
  const T = React.useContext(VM.Ctx);
  return (
    <div
      onClick={onClick}
      className={onClick ? 'vm-press' : ''}
      style={{
        background: sunk ? T.surfaceSunk : T.surface,
        borderRadius: 26,
        padding: padded ? 18 : 0,
        boxShadow: raised && !sunk ? T.shadowSoft : 'none',
        border: `1px solid ${T.border}`,
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
    >{children}</div>
  );
};

VM.Btn = function Btn({ children, onClick, variant = 'primary', full = false, size = 'lg', icon, style = {} }) {
  const T = React.useContext(VM.Ctx);
  const pad = size === 'lg' ? '17px 26px' : size === 'sm' ? '10px 16px' : '14px 22px';
  const fontSize = T.fs(size === 'lg' ? 18 : size === 'sm' ? 15 : 16.5);
  const variants = {
    primary: { background: T.primary, color: T.on, boxShadow: `0 12px 24px -10px ${T.primary}` },
    soft: { background: T.soft, color: T.deep, boxShadow: 'none' },
    ghost: { background: 'transparent', color: T.text, boxShadow: 'none', border: `1.5px solid ${T.borderStrong}` },
    quiet: { background: T.surfaceAlt, color: T.text, boxShadow: 'none' },
  };
  return (
    <button
      onClick={onClick}
      className="vm-press"
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        width: full ? '100%' : 'auto', padding: pad, border: 'none',
        borderRadius: 999, fontFamily: T.fonts.body, fontWeight: 600,
        fontSize, letterSpacing: 0.1, cursor: 'pointer', lineHeight: 1.1, whiteSpace: 'nowrap',
        ...variants[variant], ...style,
      }}
    >
      {icon && <VM.Icon name={icon} size={T.fs(20)} color={variants[variant].color} />}
      {children}
    </button>
  );
};

VM.IconBtn = function IconBtn({ name, onClick, size = 46, bg, color, iconSize, style = {} }) {
  const T = React.useContext(VM.Ctx);
  return (
    <button onClick={onClick} className="vm-press" style={{
      width: size, height: size, borderRadius: 999, border: `1px solid ${T.border}`,
      background: bg || T.surface, display: 'flex', alignItems: 'center', justifyContent: 'center',
      cursor: 'pointer', boxShadow: T.shadowSoft, ...style,
    }}>
      <VM.Icon name={name} size={iconSize || size * 0.46} color={color || T.text} />
    </button>
  );
};

// circular progress ring
VM.Ring = function Ring({ value = 0, size = 92, stroke = 9, color, track, children }) {
  const T = React.useContext(VM.Ctx);
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track || T.surfaceSunk} strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color || T.primary} strokeWidth={stroke}
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value)}
          style={{ transition: 'stroke-dashoffset 0.9s cubic-bezier(.4,0,.2,1)' }} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        {children}
      </div>
    </div>
  );
};

VM.Tag = function Tag({ children, color, bg, style = {} }) {
  const T = React.useContext(VM.Ctx);
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '6px 12px', borderRadius: 999, background: bg || T.faint,
      color: color || T.deep, fontSize: T.fs(13.5), fontWeight: 600,
      fontFamily: T.fonts.body, letterSpacing: 0.2, whiteSpace: 'nowrap', ...style,
    }}>{children}</span>
  );
};

// striped media placeholder (for the real demo video)
VM.MediaPlaceholder = function MediaPlaceholder({ label = 'vidéo démo', height = 200, radius = 22, children, style = {} }) {
  const T = React.useContext(VM.Ctx);
  return (
    <div style={{
      position: 'relative', height, borderRadius: radius, overflow: 'hidden',
      background: `repeating-linear-gradient(135deg, ${T.surfaceSunk} 0 14px, ${T.surfaceAlt} 14px 28px)`,
      border: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
      ...style,
    }}>
      {children}
      <span style={{
        position: 'absolute', bottom: 10, left: 12, fontFamily: 'ui-monospace, Menlo, monospace',
        fontSize: 11, letterSpacing: 0.5, color: T.textFaint, background: T.surface,
        padding: '3px 8px', borderRadius: 6, textTransform: 'uppercase',
      }}>{label}</span>
    </div>
  );
};

// reveal-on-mount flag — uses a timer (not rAF) so it still fires in an
// offscreen/throttled iframe; transitions always settle at the final value
// even if the visual interpolation is skipped, so content never stays hidden.
VM.useReveal = function useReveal(delay = 24) {
  const [on, setOn] = React.useState(false);
  React.useEffect(() => { const id = setTimeout(() => setOn(true), delay); return () => clearTimeout(id); }, []);
  return on;
};

// staggered reveal wrapper (transition-based, robust to paused animations)
VM.Reveal = function Reveal({ children, delay = 0, y = 14, style = {} }) {
  const on = VM.useReveal(delay + 30);
  return (
    <div style={{
      opacity: on ? 1 : 0,
      transform: on ? 'none' : `translateY(${y}px)`,
      transition: 'opacity 0.6s cubic-bezier(.22,.61,.36,1), transform 0.6s cubic-bezier(.22,.61,.36,1)',
      ...style,
    }}>{children}</div>
  );
};

VM.Avatar = function Avatar({ initials = 'M', size = 48, style = {} }) {
  const T = React.useContext(VM.Ctx);
  return (
    <div style={{
      width: size, height: size, borderRadius: 999, flexShrink: 0,
      background: T.soft, color: T.deep, display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: T.fonts.display, fontWeight: 600, fontSize: size * 0.42,
      border: `1px solid ${T.border}`, ...style,
    }}>{initials}</div>
  );
};
