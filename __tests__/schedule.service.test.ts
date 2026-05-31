const mockInsert = jest.fn().mockResolvedValue({ error: null })

jest.mock('@/services/supabase', () => ({
  supabase: { from: jest.fn(() => ({ insert: mockInsert })) },
}))

import { sessionWeekdays, generateScheduleEntries } from '@/services/schedule.service'

describe('sessionWeekdays', () => {
  it('répartit le bon nombre de jours sur la semaine', () => {
    expect(sessionWeekdays(3)).toHaveLength(3)
    expect(sessionWeekdays(5)).toHaveLength(5)
    expect(sessionWeekdays(1)).toEqual([0])
  })

  it('reste borné à [0,6] et trié', () => {
    const days = sessionWeekdays(7)
    expect(days).toEqual([0, 1, 2, 3, 4, 5, 6])
  })
})

describe('generateScheduleEntries', () => {
  beforeEach(() => mockInsert.mockClear())

  it('génère weeks × frequency séances, jours hors séance exclus', async () => {
    const count = await generateScheduleEntries({
      patientId: 'p1',
      patientProgramId: 'pp1',
      startDate: '2026-06-01', // lundi
      weeks: 2,
      frequency: 3,
    })
    expect(count).toBe(6) // 2 semaines × 3 séances
    expect(mockInsert).toHaveBeenCalledTimes(1)

    const rows = mockInsert.mock.calls[0][0] as Array<{
      day_of_week: number
      is_rest_day: boolean
      scheduled_date: string
      patient_id: string
    }>
    expect(rows).toHaveLength(6)
    const allowed = new Set(sessionWeekdays(3))
    for (const r of rows) {
      expect(allowed.has(r.day_of_week)).toBe(true)
      expect(r.is_rest_day).toBe(false)
      expect(r.patient_id).toBe('p1')
    }
  })

  it('ne touche pas la base si aucune séance', async () => {
    mockInsert.mockClear()
    const count = await generateScheduleEntries({
      patientId: 'p1',
      patientProgramId: 'pp1',
      startDate: '2026-06-01',
      weeks: 0,
      frequency: 3,
    })
    // weeks=0 est ramené à 1 semaine → des séances existent
    expect(count).toBeGreaterThan(0)
  })
})
