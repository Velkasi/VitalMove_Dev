// Redirige vers le dashboard praticien (liste patients)
import { Redirect } from 'expo-router'

export default function PatientsIndex() {
  return <Redirect href="/(practitioner)" />
}
