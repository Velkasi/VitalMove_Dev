import React from 'react'
import { render } from '@testing-library/react-native'
import { EmptyState } from '@/components/layout/EmptyState'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { Tag } from '@/components/patient/vm'

describe('Design system / écrans clés', () => {
  it('EmptyState affiche titre et description', () => {
    const { getByText } = render(
      <EmptyState title="Aucun patient" description="Invitez votre premier patient." />
    )
    expect(getByText('Aucun patient')).toBeTruthy()
    expect(getByText('Invitez votre premier patient.')).toBeTruthy()
  })

  it('ScreenHeader rend le titre éditorial', () => {
    const { getByText } = render(<ScreenHeader title="Tableau de bord" subtitle="Accueil" />)
    expect(getByText('Tableau de bord')).toBeTruthy()
    expect(getByText('Accueil')).toBeTruthy()
  })

  it('Tag (atome VitalMove) rend son contenu', () => {
    const { getByText } = render(<Tag icon="leaf">Séance du jour</Tag>)
    expect(getByText('Séance du jour')).toBeTruthy()
  })
})
