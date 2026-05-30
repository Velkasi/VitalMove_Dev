// CRON quotidien 8h — Envoie des push notifications aux patients qui ont des exercices aujourd'hui
// Configuration CRON via Supabase Dashboard : 0 8 * * *
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const EXPO_PUSH_URL = 'https://exp.host/--/api/v2/push/send'

Deno.serve(async (_req: Request) => {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  )

  const today = new Date().toISOString().split('T')[0]

  // Récupérer les patients qui ont des séances aujourd'hui (non repos)
  const { data: entries, error } = await supabase
    .from('schedule_entries')
    .select('patient_id, patients(full_name, push_token)')
    .eq('scheduled_date', today)
    .eq('is_rest_day', false)

  if (error) {
    console.error('Erreur récupération schedule_entries:', error)
    return new Response(JSON.stringify({ error: error.message }), { status: 500 })
  }

  if (!entries || entries.length === 0) {
    return new Response(JSON.stringify({ sent: 0 }), { status: 200 })
  }

  // Dédoublonner par patient_id
  const uniquePatients = new Map<string, { full_name: string; push_token?: string }>()
  for (const entry of entries) {
    if (!uniquePatients.has(entry.patient_id)) {
      const patient = entry.patients as { full_name: string; push_token?: string } | null
      if (patient?.push_token) {
        uniquePatients.set(entry.patient_id, patient)
      }
    }
  }

  // Envoyer les notifications via Expo Push API
  const messages = Array.from(uniquePatients.values())
    .filter((p) => p.push_token)
    .map((p) => ({
      to: p.push_token,
      sound: 'default',
      title: 'KinéSuivi',
      body: `Bonjour ${p.full_name}, vos exercices du jour vous attendent !`,
      data: { screen: 'today' },
    }))

  if (messages.length === 0) {
    return new Response(JSON.stringify({ sent: 0, reason: 'Aucun token push disponible' }), { status: 200 })
  }

  const response = await fetch(EXPO_PUSH_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(messages),
  })

  const result = await response.json()

  return new Response(
    JSON.stringify({ sent: messages.length, result }),
    { headers: { 'Content-Type': 'application/json' } },
  )
})
