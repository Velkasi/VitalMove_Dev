export const queryKeys = {
  // Auth
  profile: ['profile'] as const,

  // Patients
  patients: ['patients'] as const,
  patient: (id: string) => ['patients', id] as const,

  // Practitioners
  practitioner: (id: string) => ['practitioners', id] as const,

  // Programs
  programs: ['programs'] as const,
  program: (id: string) => ['programs', id] as const,
  patientPrograms: (patientId: string) => ['programs', 'patient', patientId] as const,
  activeProgram: (patientId: string) => ['programs', 'active', patientId] as const,

  // Exercises
  exercises: ['exercises'] as const,
  exercise: (id: string) => ['exercises', id] as const,

  // Schedule
  schedule: (patientId: string) => ['schedule', patientId] as const,
  scheduleRange: (patientId: string, from: string, to: string) =>
    ['schedule', patientId, from, to] as const,
  todaySchedule: (patientId: string) => ['schedule', 'today', patientId] as const,

  // Progress
  progress: (patientId: string) => ['progress', patientId] as const,
  progressHistory: (patientId: string) => ['progress', 'history', patientId] as const,
  todayProgress: (patientId: string) => ['progress', 'today', patientId] as const,
  adherence: (patientId: string) => ['adherence', patientId] as const,
  allAdherence: ['adherence', 'all'] as const,
  painAlerts: ['progress', 'alerts'] as const,

  // Videos
  videoUrl: (videoId: string) => ['videoUrl', videoId] as const,

  // Medications
  medications: (patientId: string) => ['medications', patientId] as const,

  // Appointments
  appointments: (patientId: string) => ['appointments', patientId] as const,
  upcomingAppointment: (patientId: string) => ['appointments', 'upcoming', patientId] as const,
} as const
