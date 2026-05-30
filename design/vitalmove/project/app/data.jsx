// data.jsx — VitalMove demo content
const VM = (window.VM = window.VM || {});

VM.DATA = {
  patient: { name: 'Marguerite', initials: 'M', age: 72, program: 'Rééducation du genou', week: 3, totalWeeks: 8 },
  kine: { name: 'Camille Rousseau', role: 'Kinésithérapeute', initials: 'CR' },
  today: 'Mercredi 28 mai',
  exercises: [
    { id: 'e1', name: 'Flexion du genou', zone: 'Genou droit', sets: 3, reps: 12, minutes: 4, done: true,
      steps: ['Asseyez-vous bien au fond de la chaise, dos droit.', 'Tendez lentement la jambe droite devant vous.', 'Maintenez 3 secondes, puis reposez doucement le pied.'] },
    { id: 'e2', name: 'Étirement du mollet', zone: 'Mollet', sets: 2, reps: 0, hold: 30, minutes: 3, done: true,
      steps: ['Placez-vous face à un mur, mains à hauteur des épaules.', 'Reculez la jambe droite, talon au sol.', 'Penchez-vous en avant jusqu’à sentir un étirement doux.'] },
    { id: 'e3', name: 'Renforcement quadriceps', zone: 'Cuisse', sets: 3, reps: 10, minutes: 5, done: false,
      steps: ['Allongez-vous sur le dos, une jambe pliée.', 'Levez la jambe tendue à 20 cm du sol.', 'Tenez 2 secondes, redescendez en contrôlant.'] },
    { id: 'e4', name: 'Équilibre sur une jambe', zone: 'Stabilité', sets: 2, reps: 0, hold: 20, minutes: 3, done: false,
      steps: ['Tenez-vous près d’un appui solide.', 'Levez doucement un pied du sol.', 'Gardez l’équilibre en respirant calmement.'] },
  ],
  meds: [
    { id: 'm1', name: 'Paracétamol', dose: '1000 mg', time: '08:00', taken: true },
    { id: 'm2', name: 'Anti-inflammatoire', dose: '1 comprimé', time: '13:00', taken: false },
    { id: 'm3', name: 'Paracétamol', dose: '1000 mg', time: '20:00', taken: false },
  ],
  appointment: { with: 'Camille Rousseau', date: 'Vendredi 30 mai', time: '14:30', place: 'Cabinet Les Tilleuls' },
  // weekly pain trend (0 = aucune douleur, 10 = forte) — gentle downward trend
  pain: [
    { d: 'L', v: 6 }, { d: 'M', v: 5 }, { d: 'M', v: 5 }, { d: 'J', v: 4 },
    { d: 'V', v: 3 }, { d: 'S', v: 3 }, { d: 'D', v: 2 },
  ],
  // weekly session completion (true = séance faite)
  week: [
    { d: 'L', done: true }, { d: 'M', done: true }, { d: 'M', done: true }, { d: 'J', done: true },
    { d: 'V', done: true }, { d: 'S', done: false }, { d: 'D', done: false },
  ],
  streak: 5,
  emergency: { contact: { name: 'Julien (fils)', phone: '06 12 34 56 78' }, samu: '15' },
};
