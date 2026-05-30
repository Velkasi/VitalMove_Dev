// progress-profile.jsx — progress tracking + patient profile
const VM = (window.VM = window.VM || {});

VM.Progress = function Progress() {
  const T = React.useContext(VM.Ctx);
  const D = VM.DATA;
  const maxPain = 10;
  const sessionsDone = D.week.filter((w) => w.done).length;
  const shown = VM.useReveal(160);

  return (
    <div style={{ padding: '0 18px 26px' }}>
      <VM.Reveal delay={0}>
        <div style={{ padding: '8px 4px 18px' }}>
          <h1 style={{ margin: 0, fontFamily: T.fonts.display, fontWeight: 600, fontSize: T.fs(28), color: T.text, letterSpacing: -0.4 }}>Vos progrès</h1>
          <div style={{ marginTop: 6, fontFamily: T.fonts.body, fontSize: T.fs(15.5), color: T.textMuted }}>Semaine {D.patient.week} sur {D.patient.totalWeeks}</div>
        </div>
      </VM.Reveal>

      {/* streak hero */}
      <VM.Reveal delay={70}>
        <VM.Card style={{ padding: 22, background: `linear-gradient(145deg, ${T.surface}, ${T.faint})`, display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 70, height: 70, borderRadius: 999, background: T.soft, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <VM.Icon name="flame" size={36} color={T.primary} />
          </div>
          <div>
            <div style={{ fontFamily: T.fonts.display, fontWeight: 600, fontSize: T.fs(32), color: T.text, lineHeight: 1 }}>{D.streak} jours</div>
            <div style={{ marginTop: 6, fontFamily: T.fonts.body, fontSize: T.fs(15.5), color: T.textMuted, maxWidth: 200, textWrap: 'pretty' }}>de séances d’affilée. Continuez, vous êtes sur la bonne voie !</div>
          </div>
        </VM.Card>
      </VM.Reveal>

      {/* weekly sessions */}
      <VM.Reveal delay={140}>
        <SectionLabel T={T}>Cette semaine</SectionLabel>
        <VM.Card>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            {D.week.map((w, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 34, height: 34, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: w.done ? T.good : T.surfaceSunk, border: w.done ? 'none' : `1px solid ${T.border}`,
                }}>
                  {w.done && <VM.Icon name="check" size={18} color="#fff" stroke={2.6} />}
                </div>
                <span style={{ fontFamily: T.fonts.body, fontSize: T.fs(13.5), fontWeight: 600, color: w.done ? T.text : T.textFaint }}>{w.d}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 18, paddingTop: 16, borderTop: `1px solid ${T.border}`, textAlign: 'center', fontFamily: T.fonts.body, fontSize: T.fs(15), color: T.textMuted }}>
            <span style={{ color: T.text, fontWeight: 700 }}>{sessionsDone} séances</span> réalisées sur 7
          </div>
        </VM.Card>
      </VM.Reveal>

      {/* pain trend */}
      <VM.Reveal delay={210}>
        <SectionLabel T={T}>Évolution de la douleur</SectionLabel>
        <VM.Card>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: 130, gap: 10 }}>
            {D.pain.map((p, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, height: '100%', justifyContent: 'flex-end' }}>
                <span style={{ fontFamily: T.fonts.body, fontSize: T.fs(12.5), fontWeight: 600, color: T.textMuted }}>{p.v}</span>
                <div style={{
                  width: '100%', maxWidth: 22, borderRadius: 999,
                  height: `${(p.v / maxPain) * 100}%`,
                  background: `linear-gradient(180deg, ${T.primary}, ${T.soft})`,
                  transform: shown ? 'scaleY(1)' : 'scaleY(0)',
                  transition: `transform 0.7s cubic-bezier(.22,.61,.36,1) ${i * 70}ms`,
                  transformOrigin: 'bottom',
                }} />
                <span style={{ fontFamily: T.fonts.body, fontSize: T.fs(12.5), color: T.textFaint }}>{p.d}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', gap: 8 }}>
            <VM.Icon name="trend" size={18} color={T.good} />
            <span style={{ fontFamily: T.fonts.body, fontSize: T.fs(15), color: T.textMuted }}>
              Douleur <span style={{ color: T.good, fontWeight: 700 }}>en baisse de 4 points</span> ce mois-ci.
            </span>
          </div>
        </VM.Card>
      </VM.Reveal>

      {/* stat tiles */}
      <VM.Reveal delay={280}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 14 }}>
          <StatTile T={T} icon="dumbbell" value="18" label="séances ce mois" />
          <StatTile T={T} icon="clock" value="4h 20" label="d’exercices" />
        </div>
      </VM.Reveal>
    </div>
  );
};

function StatTile({ T, icon, value, label }) {
  return (
    <VM.Card style={{ padding: 18 }}>
      <VM.Icon name={icon} size={22} color={T.primary} />
      <div style={{ marginTop: 12, fontFamily: T.fonts.display, fontWeight: 600, fontSize: T.fs(26), color: T.text }}>{value}</div>
      <div style={{ marginTop: 2, fontFamily: T.fonts.body, fontSize: T.fs(14), color: T.textMuted }}>{label}</div>
    </VM.Card>
  );
}

function SectionLabel({ children, T }) {
  return <div style={{ fontFamily: T.fonts.body, fontWeight: 700, fontSize: T.fs(13.5), letterSpacing: 1, textTransform: 'uppercase', color: T.textMuted, padding: '24px 6px 12px' }}>{children}</div>;
}

// ───────────────────────────────────────────── profile
VM.Profile = function Profile({ onEmergency }) {
  const T = React.useContext(VM.Ctx);
  const D = VM.DATA;

  return (
    <div style={{ padding: '0 18px 26px' }}>
      <VM.Reveal delay={0}>
        <div style={{ padding: '8px 4px 18px', display: 'flex', alignItems: 'center', gap: 16 }}>
          <VM.Avatar initials={D.patient.initials} size={64} />
          <div>
            <h1 style={{ margin: 0, fontFamily: T.fonts.display, fontWeight: 600, fontSize: T.fs(26), color: T.text, letterSpacing: -0.3 }}>{D.patient.name}</h1>
            <div style={{ marginTop: 4, fontFamily: T.fonts.body, fontSize: T.fs(15.5), color: T.textMuted }}>{D.patient.age} ans · {D.patient.program}</div>
          </div>
        </div>
      </VM.Reveal>

      {/* kiné card */}
      <VM.Reveal delay={70}>
        <VM.Card style={{ padding: 18, background: `linear-gradient(145deg, ${T.surface}, ${T.faint})` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <VM.Avatar initials={D.kine.initials} size={50} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: T.fonts.body, fontSize: T.fs(13.5), color: T.textMuted, fontWeight: 600 }}>Votre kinésithérapeute</div>
              <div style={{ fontFamily: T.fonts.display, fontWeight: 600, fontSize: T.fs(19), color: T.text }}>{D.kine.name}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            <VM.Btn variant="soft" size="md" icon="chat" style={{ flex: 1 }}>Message</VM.Btn>
            <VM.Btn variant="quiet" size="md" icon="calendar" style={{ flex: 1 }}>Rendez-vous</VM.Btn>
          </div>
        </VM.Card>
      </VM.Reveal>

      {/* medications */}
      <VM.Reveal delay={140}>
        <SectionLabel T={T}>Mes médicaments</SectionLabel>
        <VM.Card padded={false} style={{ overflow: 'hidden' }}>
          {D.meds.map((m, i) => (
            <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', borderBottom: i < D.meds.length - 1 ? `1px solid ${T.border}` : 'none' }}>
              <div style={{ width: 42, height: 42, borderRadius: 13, background: m.taken ? T.goodSoft : T.faint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <VM.Icon name="pill" size={22} color={m.taken ? T.good : T.primary} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: T.fonts.body, fontWeight: 600, fontSize: T.fs(16.5), color: T.text }}>{m.name}</div>
                <div style={{ fontFamily: T.fonts.body, fontSize: T.fs(14), color: T.textMuted }}>{m.dose} · {m.time}</div>
              </div>
              {m.taken
                ? <VM.Tag bg={T.goodSoft} color={T.good}><VM.Icon name="check" size={13} color={T.good} stroke={2.6} /> Pris</VM.Tag>
                : <VM.Tag bg={T.surfaceAlt} color={T.text}>À prendre</VM.Tag>}
            </div>
          ))}
        </VM.Card>
      </VM.Reveal>

      {/* settings */}
      <VM.Reveal delay={210}>
        <SectionLabel T={T}>Réglages</SectionLabel>
        <VM.Card padded={false} style={{ overflow: 'hidden' }}>
          <SettingRow T={T} icon="bell" label="Rappels et notifications" detail="Activés" />
          <SettingRow T={T} icon="sliders" label="Taille du texte" detail="Grande" />
          <SettingRow T={T} icon="user" label="Mes informations" last />
        </VM.Card>
      </VM.Reveal>

      {/* emergency contact */}
      <VM.Reveal delay={280}>
        <SectionLabel T={T}>En cas d’urgence</SectionLabel>
        <button onClick={onEmergency} className="vm-press" style={{
          width: '100%', padding: '16px 18px', borderRadius: 22, cursor: 'pointer',
          background: T.surface, border: `1.5px solid ${T.borderStrong}`, display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left',
        }}>
          <div style={{ width: 44, height: 44, borderRadius: 999, background: '#E9C9C2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <VM.Icon name="phone" size={22} color="#B0503F" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: T.fonts.body, fontWeight: 700, fontSize: T.fs(16.5), color: T.text }}>{D.emergency.contact.name}</div>
            <div style={{ fontFamily: T.fonts.body, fontSize: T.fs(14), color: T.textMuted }}>Contact d’urgence · {D.emergency.contact.phone}</div>
          </div>
          <VM.Icon name="phone" size={22} color={T.good} />
        </button>
      </VM.Reveal>
    </div>
  );
};

function SettingRow({ T, icon, label, detail, last }) {
  return (
    <div className="vm-press" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '15px 16px', cursor: 'pointer', borderBottom: last ? 'none' : `1px solid ${T.border}` }}>
      <div style={{ width: 38, height: 38, borderRadius: 11, background: T.surfaceAlt, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <VM.Icon name={icon} size={20} color={T.text} />
      </div>
      <div style={{ flex: 1, fontFamily: T.fonts.body, fontWeight: 600, fontSize: T.fs(16.5), color: T.text }}>{label}</div>
      {detail && <span style={{ fontFamily: T.fonts.body, fontSize: T.fs(14.5), color: T.textMuted }}>{detail}</span>}
      <VM.Icon name="chevronR" size={18} color={T.textFaint} />
    </div>
  );
}
