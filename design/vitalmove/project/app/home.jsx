// home.jsx — daily dashboard + emergency overlay
const VM = (window.VM = window.VM || {});

VM.Home = function Home({ onStartSession, onOpenExercise, go, onEmergency }) {
  const T = React.useContext(VM.Ctx);
  const D = VM.DATA;
  const doneCount = D.exercises.filter((e) => e.done).length;
  const total = D.exercises.length;
  const progress = doneCount / total;
  const nextMed = D.meds.find((m) => !m.taken);

  return (
    <div style={{ padding: '0 18px 26px' }}>
      {/* header */}
      <VM.Reveal delay={0}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 4px 18px' }}>
          <div>
            <div style={{ fontFamily: T.fonts.body, fontSize: T.fs(15), color: T.textMuted, letterSpacing: 0.3 }}>{D.today}</div>
            <h1 style={{ margin: '4px 0 0', fontFamily: T.fonts.display, fontWeight: 600, fontSize: T.fs(28), color: T.text, letterSpacing: -0.4 }}>
              Bonjour, {D.patient.name}
            </h1>
          </div>
          <VM.IconBtn name="user" onClick={() => go('profile')} />
        </div>
      </VM.Reveal>

      {/* hero — séance du jour */}
      <VM.Reveal delay={70}>
        <VM.Card style={{ padding: 22, background: `linear-gradient(145deg, ${T.surface}, ${T.faint})` }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
            <div style={{ minWidth: 0 }}>
              <VM.Tag><VM.Icon name="leaf" size={14} color={T.deep} /> Séance du jour</VM.Tag>
              <div style={{ marginTop: 10, fontFamily: T.fonts.body, fontSize: T.fs(15), color: T.textMuted }}>
                {doneCount} sur {total} exercices · ≈ 15 min
              </div>
            </div>
            <VM.Ring value={progress} size={76} stroke={8.5}>
              <span style={{ fontFamily: T.fonts.display, fontWeight: 600, fontSize: T.fs(22), color: T.text }}>{Math.round(progress * 100)}%</span>
            </VM.Ring>
          </div>
          <div style={{ marginTop: 12, fontFamily: T.fonts.display, fontWeight: 600, fontSize: T.fs(24), color: T.text, lineHeight: 1.12, letterSpacing: -0.2 }}>
            {D.patient.program}
          </div>
          <div style={{ marginTop: 18 }}>
            <VM.Btn full icon="play" onClick={onStartSession}>
              {doneCount === 0 ? 'Commencer la séance' : doneCount < total ? 'Reprendre la séance' : 'Revoir la séance'}
            </VM.Btn>
          </div>
        </VM.Card>
      </VM.Reveal>

      {/* quick stats */}
      <VM.Reveal delay={140}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 14 }}>
          <VM.Card style={{ padding: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <VM.Icon name="flame" size={20} color={T.primary} />
              <span style={{ fontFamily: T.fonts.body, fontSize: T.fs(14), color: T.textMuted }}>Série</span>
            </div>
            <div style={{ marginTop: 8, fontFamily: T.fonts.display, fontWeight: 600, fontSize: T.fs(26), color: T.text }}>
              {D.streak} <span style={{ fontSize: T.fs(15), color: T.textMuted, fontFamily: T.fonts.body }}>jours</span>
            </div>
          </VM.Card>
          <VM.Card style={{ padding: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <VM.Icon name="heart" size={20} color={T.good} />
              <span style={{ fontFamily: T.fonts.body, fontSize: T.fs(14), color: T.textMuted }}>Douleur</span>
            </div>
            <div style={{ marginTop: 8, fontFamily: T.fonts.display, fontWeight: 600, fontSize: T.fs(26), color: T.text }}>
              2<span style={{ fontSize: T.fs(15), color: T.textMuted, fontFamily: T.fonts.body }}>/10</span>
              <span style={{ fontSize: T.fs(13), color: T.good, fontFamily: T.fonts.body, marginLeft: 8, fontWeight: 600 }}>↓ en baisse</span>
            </div>
          </VM.Card>
        </div>
      </VM.Reveal>

      {/* aujourd'hui */}
      <VM.Reveal delay={210}>
        <SectionLabel T={T}>Aujourd’hui</SectionLabel>
      </VM.Reveal>

      {/* medication */}
      <VM.Reveal delay={260}>
        <VM.Card onClick={() => go('profile')} style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
          <IconTile T={T} name="pill" bg={T.faint} color={T.primary} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: T.fonts.body, fontWeight: 600, fontSize: T.fs(17), color: T.text }}>
              {nextMed ? `${nextMed.name} · ${nextMed.dose}` : 'Médicaments à jour'}
            </div>
            <div style={{ fontFamily: T.fonts.body, fontSize: T.fs(14.5), color: T.textMuted, marginTop: 2 }}>
              {nextMed ? `Prochaine prise à ${nextMed.time}` : 'Aucune prise restante aujourd’hui'}
            </div>
          </div>
          {nextMed && <VM.Tag bg={T.surfaceAlt} color={T.text}>{nextMed.time}</VM.Tag>}
        </VM.Card>
      </VM.Reveal>

      {/* appointment */}
      <VM.Reveal delay={310}>
        <VM.Card style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <IconTile T={T} name="calendar" bg={T.goodSoft} color={T.good} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: T.fonts.body, fontWeight: 600, fontSize: T.fs(17), color: T.text }}>
              Séance avec {D.appointment.with.split(' ')[0]}
            </div>
            <div style={{ fontFamily: T.fonts.body, fontSize: T.fs(14.5), color: T.textMuted, marginTop: 2 }}>
              {D.appointment.date} · {D.appointment.time}
            </div>
          </div>
          <VM.Icon name="chevronR" size={20} color={T.textFaint} />
        </VM.Card>
      </VM.Reveal>

      {/* emergency */}
      <VM.Reveal delay={360}>
        <button onClick={onEmergency} className="vm-press" style={{
          width: '100%', marginTop: 18, padding: '16px 18px', borderRadius: 22, cursor: 'pointer',
          background: T.surface, border: `1.5px solid ${T.borderStrong}`,
          display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left',
        }}>
          <div style={{ width: 44, height: 44, borderRadius: 999, background: '#E9C9C2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <VM.Icon name="phone" size={22} color="#B0503F" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: T.fonts.body, fontWeight: 700, fontSize: T.fs(16.5), color: T.text }}>Besoin d’aide ?</div>
            <div style={{ fontFamily: T.fonts.body, fontSize: T.fs(14), color: T.textMuted }}>Appeler un proche ou les secours</div>
          </div>
        </button>
      </VM.Reveal>
    </div>
  );
};

function SectionLabel({ children, T }) {
  return (
    <div style={{
      fontFamily: T.fonts.body, fontWeight: 700, fontSize: T.fs(13.5),
      letterSpacing: 1, textTransform: 'uppercase', color: T.textMuted,
      padding: '24px 6px 12px',
    }}>{children}</div>
  );
}
VM.SectionLabel = SectionLabel;

function IconTile({ name, bg, color, T }) {
  return (
    <div style={{ width: 48, height: 48, borderRadius: 15, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <VM.Icon name={name} size={24} color={color} />
    </div>
  );
}
VM.IconTile = IconTile;

// ───────────────────────────────────────────── emergency overlay
VM.Emergency = function Emergency({ onClose }) {
  const T = React.useContext(VM.Ctx);
  const E = VM.DATA.emergency;
  const shown = VM.useReveal(10);
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 80, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: T.scrim, opacity: shown ? 1 : 0, transition: 'opacity 0.3s ease', backdropFilter: 'blur(2px)' }} />
      <div style={{
        position: 'relative', background: T.surface, borderRadius: '32px 32px 0 0', padding: '14px 22px 40px',
        transform: shown ? 'translateY(0)' : 'translateY(100%)', transition: 'transform 0.42s cubic-bezier(.22,.61,.36,1)', boxShadow: '0 -20px 50px -20px rgba(0,0,0,0.3)',
      }}>
        <div style={{ width: 44, height: 5, borderRadius: 999, background: T.surfaceSunk, margin: '0 auto 18px' }} />
        <h2 style={{ margin: '0 0 4px', fontFamily: T.fonts.display, fontWeight: 600, fontSize: T.fs(24), color: T.text }}>Demander de l’aide</h2>
        <p style={{ margin: '0 0 20px', fontFamily: T.fonts.body, fontSize: T.fs(15.5), color: T.textMuted }}>Choisissez qui appeler. Restez calme, l’aide arrive.</p>

        <button className="vm-press" onClick={onClose} style={callBtn(T, T.surfaceAlt, T.text)}>
          <div style={{ width: 52, height: 52, borderRadius: 999, background: T.soft, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <VM.Icon name="user" size={26} color={T.deep} />
          </div>
          <div style={{ flex: 1, textAlign: 'left' }}>
            <div style={{ fontFamily: T.fonts.body, fontWeight: 700, fontSize: T.fs(18), color: T.text }}>{E.contact.name}</div>
            <div style={{ fontFamily: T.fonts.body, fontSize: T.fs(15), color: T.textMuted }}>{E.contact.phone}</div>
          </div>
          <VM.Icon name="phone" size={24} color={T.good} />
        </button>

        <button className="vm-press" onClick={onClose} style={{ ...callBtn(T, '#B0503F', '#fff'), marginTop: 12, border: 'none' }}>
          <div style={{ width: 52, height: 52, borderRadius: 999, background: 'rgba(255,255,255,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <VM.Icon name="phone" size={26} color="#fff" />
          </div>
          <div style={{ flex: 1, textAlign: 'left' }}>
            <div style={{ fontFamily: T.fonts.body, fontWeight: 700, fontSize: T.fs(18), color: '#fff' }}>Appeler le SAMU</div>
            <div style={{ fontFamily: T.fonts.body, fontSize: T.fs(15), color: 'rgba(255,255,255,0.85)' }}>Urgence médicale · {E.samu}</div>
          </div>
        </button>

        <button onClick={onClose} className="vm-press" style={{
          width: '100%', marginTop: 18, padding: '15px', borderRadius: 999, cursor: 'pointer',
          background: 'transparent', border: 'none', fontFamily: T.fonts.body, fontWeight: 600,
          fontSize: T.fs(16.5), color: T.textMuted,
        }}>Annuler</button>
      </div>
    </div>
  );
};

function callBtn(T, bg, color) {
  return {
    width: '100%', display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
    borderRadius: 22, background: bg, border: `1px solid ${T.border}`, cursor: 'pointer',
  };
}
