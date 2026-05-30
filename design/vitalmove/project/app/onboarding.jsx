// onboarding.jsx — first-use fade-through intro
const VM = (window.VM = window.VM || {});

VM.Onboarding = function Onboarding({ onDone }) {
  const T = React.useContext(VM.Ctx);
  const [i, setI] = React.useState(0);

  const slides = [
    { icon: 'leaf', title: 'Bienvenue sur VitalMove', body: 'Votre programme de kinésithérapie, en douceur et à votre rythme. On avance ensemble, un mouvement à la fois.' },
    { icon: 'video', title: 'Des exercices guidés', body: 'Chaque exercice est accompagné d’une vidéo et d’instructions simples, pensées pour être suivies tranquillement chez vous.' },
    { icon: 'trend', title: 'Suivez vos progrès', body: 'Visualisez vos séances, votre douleur et vos améliorations semaine après semaine. Chaque petit pas compte.' },
    { icon: 'heart', title: 'Toujours accompagné', body: 'Restez en lien avec votre kinésithérapeute et joignez un proche en un geste, à tout moment.' },
  ];
  const last = i === slides.length - 1;
  const s = slides[i];

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: `linear-gradient(180deg, ${T.bgTop}, ${T.bg})` }}>
      {/* skip */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '64px 22px 0' }}>
        <button onClick={onDone} className="vm-press" style={{
          background: 'none', border: 'none', cursor: 'pointer', padding: '8px 6px',
          fontFamily: T.fonts.body, fontSize: T.fs(16), fontWeight: 600, color: T.textMuted,
        }}>Passer</button>
      </div>

      {/* art + text, cross-faded by key */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 34px' }}>
        <VM.Reveal key={i} y={12} delay={0}>
          <div style={{
            width: 132, height: 132, borderRadius: 999, margin: '0 auto 40px',
            background: `radial-gradient(circle at 32% 28%, ${T.faint}, ${T.soft})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: T.shadow, border: `1px solid ${T.border}`,
          }}>
            <VM.Icon name={s.icon} size={56} color={T.primary} stroke={1.8} />
          </div>
          <h1 style={{
            margin: 0, textAlign: 'center', fontFamily: T.fonts.display, fontWeight: 600,
            fontSize: T.fs(33), lineHeight: 1.12, color: T.text, letterSpacing: -0.3,
          }}>{s.title}</h1>
          <p style={{
            margin: '18px auto 0', maxWidth: 320, textAlign: 'center', fontFamily: T.fonts.body,
            fontSize: T.fs(17.5), lineHeight: 1.55, color: T.textMuted, textWrap: 'pretty',
          }}>{s.body}</p>
        </VM.Reveal>
      </div>

      {/* dots + cta */}
      <div style={{ padding: '0 34px 54px' }}>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 30 }}>
          {slides.map((_, k) => (
            <div key={k} style={{
              height: 8, width: k === i ? 26 : 8, borderRadius: 999,
              background: k === i ? T.primary : T.surfaceSunk,
              transition: 'all 0.4s cubic-bezier(.4,0,.2,1)',
            }} />
          ))}
        </div>
        <VM.Btn full icon={last ? 'check' : 'arrowR'} onClick={() => last ? onDone() : setI(i + 1)}>
          {last ? 'Commencer' : 'Continuer'}
        </VM.Btn>
      </div>
    </div>
  );
};
