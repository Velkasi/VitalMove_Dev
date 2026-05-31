import React from 'react'
import { renderHook, waitFor } from '@testing-library/react-native'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

jest.mock('@/services/programs.service', () => ({
  getPrograms: jest.fn(),
  getProgram: jest.fn(),
  getPatientPrograms: jest.fn(),
  getActivePatientProgram: jest.fn(),
  createProgram: jest.fn().mockResolvedValue({ id: 'prog-1', title: 'Test' }),
  updateProgram: jest.fn(),
  deleteProgram: jest.fn(),
  assignProgramWithSchedule: jest.fn().mockResolvedValue({
    patientProgram: { id: 'pp-1' },
    sessions: 12,
  }),
}))

import { useCreateProgram, useAssignProgram } from '@/hooks/usePrograms'
import * as programsService from '@/services/programs.service'

function wrapper({ children }: { children: React.ReactNode }) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}

describe('usePrograms', () => {
  it('useCreateProgram appelle le service et réussit', async () => {
    const { result } = renderHook(() => useCreateProgram(), { wrapper })
    result.current.mutate({
      practitionerId: 'doc-1',
      title: 'Genou',
      exercises: [{ exercise_id: 'e1', sort_order: 0 }],
    })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(programsService.createProgram).toHaveBeenCalledTimes(1)
  })

  it('useAssignProgram renvoie le nombre de séances générées', async () => {
    const { result } = renderHook(() => useAssignProgram(), { wrapper })
    result.current.mutate({ patientId: 'pat-1', programId: 'prog-1', startDate: '2026-06-01' })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(programsService.assignProgramWithSchedule).toHaveBeenCalled()
    expect(result.current.data?.sessions).toBe(12)
  })
})
