export const queryKeys = {
  // Auth
  profile: ['profile'] as const,

  // Patients
  patients: ['patients'] as const,
  patient: (id: string) => ['patients', id] as const,

  // Programs
  programs: ['programs'] as const,
  program: (id: string) => ['programs', id] as const,
  patientPrograms: (patientId: string) => ['programs', 'patient', patientId] as const,

  // Exercises
  exercises: ['exercises'] as const,
  exercise: (id: string) => ['exercises', id] as const,

  // Schedule
  schedule: (patientId: string) => ['schedule', patientId] as const,
  todaySchedule: (patientId: string) => ['schedule', 'today', patientId] as const,

  // Progress
  progress: (patientId: string) => ['progress', patientId] as const,
  adherence: (patientId: string) => ['adherence', patientId] as const,

  // Videos
  videoUrl: (videoId: string) => ['videoUrl', videoId] as const,
} as const
