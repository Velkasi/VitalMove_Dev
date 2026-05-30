import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

Deno.serve(async (req: Request) => {
  // Preflight CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const { videoId } = await req.json() as { videoId: string }

    if (!videoId) {
      return new Response(JSON.stringify({ error: 'videoId requis' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    // Client avec service_role pour bypass RLS côté Edge Function
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    )

    // Vérifier que l'utilisateur JWT est authentifié
    const authHeader = req.headers.get('Authorization')!
    const { data: { user }, error: authError } = await supabase.auth.getUser(
      authHeader.replace('Bearer ', '')
    )

    if (authError || !user) {
      return new Response(JSON.stringify({ error: 'Non autorisé' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    // Récupérer la vidéo et vérifier les droits d'accès
    const { data: video, error: videoError } = await supabase
      .from('videos')
      .select('storage_path, exercise_id, exercises(practitioner_id)')
      .eq('id', videoId)
      .single()

    if (videoError || !video) {
      return new Response(JSON.stringify({ error: 'Vidéo introuvable' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    // Vérifier que l'utilisateur a le droit d'accéder à cette vidéo
    const exercise = video.exercises as { practitioner_id: string } | null
    const isPractitioner = exercise?.practitioner_id === user.id

    if (!isPractitioner) {
      // Vérifier si c'est un patient du praticien
      const { data: patient } = await supabase
        .from('patients')
        .select('id')
        .eq('id', user.id)
        .eq('practitioner_id', exercise?.practitioner_id ?? '')
        .single()

      if (!patient) {
        return new Response(JSON.stringify({ error: 'Accès refusé' }), {
          status: 403,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        })
      }
    }

    // Générer la signed URL (TTL 1 heure)
    const { data: signedData, error: signedError } = await supabase.storage
      .from('exercise-videos')
      .createSignedUrl(video.storage_path, 3600)

    if (signedError || !signedData) {
      return new Response(JSON.stringify({ error: 'Impossible de générer la URL' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const expiresAt = new Date(Date.now() + 3600 * 1000).toISOString()

    return new Response(
      JSON.stringify({ signedUrl: signedData.signedUrl, expiresAt }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    )
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Erreur interne' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
