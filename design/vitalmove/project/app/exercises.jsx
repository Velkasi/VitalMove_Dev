// exercises.jsx — exercise list + full-screen guided player
const VM = (window.VM = window.VM || {});

VM.Exercises = function Exercises({ onOpen, onStartAll }) {
  const T = React.useContext(VM.Ctx);
  const D = VM.DATA;
  const doneCount = D.exercises.filter((e) => e.done).length;

  return (
    <div style={{ padding: '0 18px 26px' }}>
      <VM.Reveal delay={0}>
        <div style={{ padding: '8px 4px 18px' }}>
          <VM.Tag><VM.Icon name="leaf" size={14} color={T.deep} /> {D.patient.program} · Semaine {D.patient.week}</VM.Tag>
          <h1 style={{ margin: '12px 0 0', fontFamily: T.fonts.display, fontWeight: 600, fontSize: T.fs(28), color: T.text, letterSpacing: -0.4 }}>
            Vos exercices
          </h1>
          <div style={{ marginTop: 6, fontFamily: T.fonts.body, fontSize: T.fs(15.5), color: T.textMuted }}>
            {doneCount}/{D.exercises.length} terminés aujourd’hui
          </div>
        </div>
      </VM.Reveal>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {D.exercises.map((e, i) => (
          <VM.Reveal key={e.id} delay={60 + i * 65}>
            <VM.Card onClick={() => onOpen(i)} padded={false} style={{ overflow: 'hidden', display: 'flex', alignItems: 'stretch' }}>
              <div style={{
                width: 96, flexShrink: 0, position: 'relative',
                background: `repeating-linear-gradient(135deg, ${T.surfaceSunk} 0 10px, ${T.surfaceAlt} 10px 20px)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ width: 40, height: 40, borderRadius: 999, background: T.surface, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: T.shadowSoft }}>
                  <VM.Icon name="play" size={18} color={T.primary} />
                </div>
                {e.done && (
                  <div style={{ position: 'absolute', top: 8, left: 8, width: 24, height: 24, borderRadius: 999, background: T.good, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <VM.Icon name="check" size={15} color="#fff" stroke={2.6} />
                  </div>
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0, padding: '15px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontFamily: T.fonts.display, fontWeight: 600, fontSize: T.fs(18.5), color: T.text, lineHeight: 1.18 }}>{e.name}</div>
                <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'nowrap' }}>
                  <span style={{ fontFamily: T.fonts.body, fontSize: T.fs(14), color: T.textMuted, whiteSpace: 'nowrap' }}>{e.zone}</span>
                  <span style={{ width: 3, height: 3, borderRadius: 999, background: T.textFaint, flexShrink: 0 }} />
                  <span style={{ fontFamily: T.fonts.body, fontSize: T.fs(14), color: T.textMuted, whiteSpace: 'nowrap' }}>
                    {e.reps ? `${e.sets} × ${e.reps}` : `${e.sets} × ${e.hold}s`}
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', paddingRight: 14 }}>
                <VM.Icon name="chevronR" size={20} color={T.textFaint} />
              </div>
            </VM.Card>
          </VM.Reveal>
        ))}
      </div>

      <VM.Reveal delay={60 + D.exercises.length * 65 + 40}>
        <div style={{ marginTop: 22 }}>
          <VM.Btn full icon="play" onClick={onStartAll}>Démarrer toute la séance</VM.Btn>
        </div>
      </VM.Reveal>
    </div>
  );
};

// ───────────────────────────────────────────── guided player
VM.Player = function Player({ startIndex = 0, onClose }) {
  const T = React.useContext(VM.Ctx);
  const list = VM.DATA.exercises;
  const [idx, setIdx] = React.useState(startIndex);
  const [playing, setPlaying] = React.useState(true);
  const [elapsed, setElapsed] = React.useState(0);
  const [finishing, setFinishing] = React.useState(false);
  const e = list[idx];
  const duration = e.minutes * 60;
  const shown = VM.useReveal(10);

  React.useEffect(() => { setElapsed(0); setPlaying(true); }, [idx]);
  React.useEffect(() => {
    if (!playing || finishing) return;
    const t = setInterval(() => setElapsed((s) => Math.min(s + 1, duration)), 1000);
    return () => clearInterval(t);
  }, [playing, finishing, duration]);

  const progress = Math.min(elapsed / duration, 1);
  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const isLast = idx === list.length - 1;

  if (finishing) return <PainFeedback T={T} onClose={onClose} />;

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 80, background: `linear-gradient(180deg, ${T.bgTop}, ${T.bg})`, opacity: shown ? 1 : 0, transition: 'opacity 0.32s ease', display: 'flex', flexDirection: 'column' }}>
      {/* top bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '60px 18px 10px' }}>
        <VM.IconBtn name="x" onClick={onClose} />
        <div style={{ fontFamily: T.fonts.body, fontWeight: 600, fontSize: T.fs(15), color: T.textMuted }}>
          Exercice {idx + 1} / {list.length}
        </div>
        <div style={{ width: 46 }} />
      </div>

      {/* segment progress */}
      <div style={{ display: 'flex', gap: 6, padding: '8px 18px 4px' }}>
        {list.map((_, k) => (
          <div key={k} style={{ flex: 1, height: 5, borderRadius: 999, background: T.surfaceSunk, overflow: 'hidden' }}>
            <div style={{ height: '100%', borderRadius: 999, background: T.primary, width: k < idx ? '100%' : k === idx ? `${progress * 100}%` : '0%', transition: 'width 0.5s linear' }} />
          </div>
        ))}
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '14px 18px 24px' }}>
        {/* video placeholder with breathing play */}
        <VM.MediaPlaceholder height={210} label="vidéo de démonstration">
          <div className={playing ? 'vm-breathe' : ''} style={{ width: 76, height: 76, borderRadius: 999, background: T.surface, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: T.shadow }}>
            <VM.Icon name={playing ? 'pause' : 'play'} size={30} color={T.primary} />
          </div>
        </VM.MediaPlaceholder>

        {/* title + meta */}
        <VM.Reveal key={idx} y={10} delay={0}>
          <h1 style={{ margin: '22px 0 0', fontFamily: T.fonts.display, fontWeight: 600, fontSize: T.fs(27), color: T.text, letterSpacing: -0.3 }}>{e.name}</h1>
          <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
            <VM.Tag><VM.Icon name="dumbbell" size={14} color={T.deep} /> {e.reps ? `${e.sets} séries × ${e.reps}` : `${e.sets} × ${e.hold}s`}</VM.Tag>
            <VM.Tag bg={T.surfaceAlt} color={T.text}><VM.Icon name="clock" size={14} color={T.textMuted} /> {fmt(elapsed)} / {fmt(duration)}</VM.Tag>
          </div>

          {/* steps */}
          <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {e.steps.map((st, k) => (
              <div key={k} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <div style={{ width: 30, height: 30, borderRadius: 999, background: T.faint, color: T.deep, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: T.fonts.display, fontWeight: 600, fontSize: T.fs(15) }}>{k + 1}</div>
                <p style={{ margin: '3px 0 0', fontFamily: T.fonts.body, fontSize: T.fs(16.5), lineHeight: 1.5, color: T.text, textWrap: 'pretty' }}>{st}</p>
              </div>
            ))}
          </div>
        </VM.Reveal>
      </div>

      {/* controls */}
      <div style={{ padding: '12px 18px 40px', background: `linear-gradient(180deg, transparent, ${T.bg} 30%)`, display: 'flex', alignItems: 'center', gap: 12 }}>
        <VM.IconBtn name="chevronL" size={56} onClick={() => setIdx(Math.max(0, idx - 1))} style={{ opacity: idx === 0 ? 0.4 : 1 }} iconSize={24} />
        <VM.Btn full icon={playing ? 'pause' : 'play'} variant={playing ? 'soft' : 'primary'} onClick={() => setPlaying(!playing)} style={{ flex: 1 }}>
          {playing ? 'Pause' : 'Reprendre'}
        </VM.Btn>
        {isLast
          ? <VM.IconBtn name="check" size={56} bg={T.good} color="#fff" onClick={() => setFinishing(true)} iconSize={24} />
          : <VM.IconBtn name="chevronR" size={56} onClick={() => setIdx(Math.min(list.length - 1, idx + 1))} iconSize={24} />
        }
      </div>
    </div>
  );
};

// pain feedback after the session
function PainFeedback({ T, onClose }) {
  const [val, setVal] = React.useState(null);
  const shown = VM.useReveal(10);
  const faces = [
    { v: 0, label: 'Aucune', c: T.good }, { v: 2, label: 'Légère', c: T.good },
    { v: 4, label: 'Modérée', c: '#C9A35C' }, { v: 6, label: 'Gênante', c: '#C98A5C' },
    { v: 8, label: 'Forte', c: '#B0503F' },
  ];
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 80, background: `linear-gradient(180deg, ${T.bgTop}, ${T.bg})`, opacity: shown ? 1 : 0, transition: 'opacity 0.32s ease', display: 'flex', flexDirection: 'column', padding: '0 24px' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <VM.Reveal y={12} delay={40}>
          <div style={{ width: 84, height: 84, borderRadius: 999, margin: '0 auto 24px', background: T.goodSoft, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <VM.Icon name="check" size={42} color={T.good} stroke={2.4} />
          </div>
          <h1 style={{ margin: 0, textAlign: 'center', fontFamily: T.fonts.display, fontWeight: 600, fontSize: T.fs(28), color: T.text }}>Séance terminée !</h1>
          <p style={{ margin: '12px auto 0', maxWidth: 300, textAlign: 'center', fontFamily: T.fonts.body, fontSize: T.fs(16.5), lineHeight: 1.5, color: T.textMuted }}>
            Bravo Marguerite. Comment évaluez-vous votre douleur après ces exercices ?
          </p>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginTop: 32 }}>
            {faces.map((f) => (
              <button key={f.v} onClick={() => setVal(f.v)} className="vm-press" style={{
                flex: 1, padding: '14px 4px', borderRadius: 18, cursor: 'pointer',
                background: val === f.v ? f.c : T.surface,
                border: `1.5px solid ${val === f.v ? f.c : T.border}`,
                transition: 'all 0.25s ease',
              }}>
                <div style={{ fontFamily: T.fonts.display, fontWeight: 600, fontSize: T.fs(20), color: val === f.v ? '#fff' : T.text }}>{f.v}</div>
                <div style={{ fontFamily: T.fonts.body, fontSize: T.fs(11.5), color: val === f.v ? 'rgba(255,255,255,0.9)' : T.textMuted, marginTop: 3 }}>{f.label}</div>
              </button>
            ))}
          </div>
        </VM.Reveal>
      </div>
      <div style={{ padding: '0 0 44px' }}>
        <VM.Btn full icon="check" onClick={onClose} style={{ opacity: val === null ? 0.55 : 1 }}>Enregistrer</VM.Btn>
      </div>
    </div>
  );
}
