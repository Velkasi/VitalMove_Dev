import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface InvitePatientPayload {
  email: string
  fullName: string
  pathology?: string
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const authHeader = req.headers.get('Authorization')!

    // Client admin pour inviteUserByEmail
    const adminClient = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    )

    // Client utilisateur pour vérifier l'identité du praticien
    const userClient = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_ANON_KEY')!,
      { global: { headers: { Authorization: authHeader } } },
    )

    const { data: { user }, error: authError } = await userClient.auth.getUser()
    if (authError || !user) {
      return new Response(JSON.stringify({ error: 'Non autorisé' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    // Vérifier que l'utilisateur est bien un praticien
    const { data: practitioner } = await adminClient
      .from('practitioners')
      .select('id')
      .eq('id', user.id)
      .single()

    if (!practitioner) {
      return new Response(JSON.stringify({ error: 'Accès réservé aux praticiens' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const { email, fullName, pathology } = await req.json() as InvitePatientPayload

    if (!email || !fullName) {
      return new Response(JSON.stringify({ error: 'email et fullName requis' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    // Inviter l'utilisateur patient via magic link
    const { data: inviteData, error: inviteError } = await adminClient.auth.admin.inviteUserByEmail(
      email,
      {
        data: {
          role: 'patient',
          full_name: fullName,
          practitioner_id: user.id,
        },
        redirectTo: `${Deno.env.get('APP_URL') ?? 'vitalmove://'}auth/callback`,
      }
    )

    if (inviteError || !inviteData.user) {
      return new Response(JSON.stringify({ error: inviteError?.message ?? 'Erreur invitation' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    // Créer le profil patient dans la table patients
    const { error: patientError } = await adminClient.from('patients').insert({
      id: inviteData.user.id,
      practitioner_id: user.id,
      full_name: fullName,
      email,
      pathology: pathology ?? null,
    })

    if (patientError) {
      return new Response(JSON.stringify({ error: patientError.message }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    return new Response(
      JSON.stringify({ success: true, patientId: inviteData.user.id }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    )
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Erreur interne' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
