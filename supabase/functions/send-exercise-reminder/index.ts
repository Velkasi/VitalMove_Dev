// Rappels push VitalMove (invoqué par CRON avec le service role en Bearer).
//   - type=morning (défaut, ex. CRON 0 8 * * *) : séance du jour + médicaments.
//   - type=evening (ex. CRON 0 19 * * *) : rattrapage des séances non faites.
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const EXPO_PUSH_URL = 'https://exp.host/--/api/v2/push/send'

interface PatientLite { full_name: string; push_token: string | null }

Deno.serve(async (req: Request) => {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  )

  const url = new URL(req.url)
  const type = url.searchParams.get('type') === 'evening' ? 'evening' : 'morning'
  const today = new Date().toISOString().split('T')[0]

  // Patients avec une séance planifiée aujourd'hui (hors repos).
  const { data: entries, error } = await supabase
    .from('schedule_entries')
    .select('patient_id, patients(full_name, push_token)')
    .eq('scheduled_date', today)
    .eq('is_rest_day', false)

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 })
  }
  if (!entries || entries.length === 0) {
    return new Response(JSON.stringify({ sent: 0 }), { status: 200 })
  }

  // Le soir : ne notifier que ceux qui n'ont PAS validé d'exercice aujourd'hui.
  let doneSet = new Set<string>()
  if (type === 'evening') {
    const { data: done } = await supabase
      .from('progress_tracking')
      .select('patient_id')
      .eq('scheduled_date', today)
      .not('completed_at', 'is', null)
    doneSet = new Set((done ?? []).map((d: { patient_id: string }) => d.patient_id))
  }

  // Dédoublonnage + filtre token / déjà fait.
  const patients = new Map<string, PatientLite>()
  for (const entry of entries as Array<{ patient_id: string; patients: PatientLite | null }>) {
    if (patients.has(entry.patient_id)) continue
    if (type === 'evening' && doneSet.has(entry.patient_id)) continue
    if (entry.patients?.push_token) patients.set(entry.patient_id, entry.patients)
  }

  // Médicaments à prendre aujourd'hui (matin uniquement) pour personnaliser le message.
  let medsByPatient = new Set<string>()
  if (type === 'morning' && patients.size > 0) {
    const { data: meds } = await supabase
      .from('medications')
      .select('patient_id')
      .eq('active', true)
      .in('patient_id', [...patients.keys()])
    medsByPatient = new Set((meds ?? []).map((m: { patient_id: string }) => m.patient_id))
  }

  const messages = [...patients.entries()]
    .map(([patientId, p]) => {
      const body =
        type === 'evening'
          ? `${p.full_name}, il est encore temps de faire votre séance du jour 💪`
          : `Bonjour ${p.full_name}, vos exercices du jour vous attendent !${medsByPatient.has(patientId) ? ' Pensez aussi à vos médicaments.' : ''}`
      return {
        to: p.push_token,
        sound: 'default',
        title: type === 'evening' ? 'Séance à terminer' : 'VitalMove',
        body,
        data: { screen: 'today' },
      }
    })

  if (messages.length === 0) {
    return new Response(JSON.stringify({ sent: 0, reason: 'Aucun destinataire' }), { status: 200 })
  }

  const response = await fetch(EXPO_PUSH_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(messages),
  })
  const result = await response.json()

  return new Response(
    JSON.stringify({ type, sent: messages.length, result }),
    { headers: { 'Content-Type': 'application/json' } },
  )
})
