import { createClient } from 'npm:@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-bridge-token',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
}

const QORI_RESTAURANT_ID = 'caf52957-16f5-433b-8bd3-297e8bc343c4'
const JOB_COLUMNS = 'id, destination, content, created_at'

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const providedToken = req.headers.get('x-bridge-token')
  if (!providedToken) {
    return json({ error: 'Unauthorized' }, 401)
  }

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  )

  // 1. Resolve the restaurant from the token
  let restaurantId: string | null = null
  const legacyToken = Deno.env.get('PRINT_BRIDGE_TOKEN')

  if (legacyToken && providedToken === legacyToken) {
    restaurantId = QORI_RESTAURANT_ID
  } else {
    const { data: printers, error: printerErr } = await supabase
      .from('printers')
      .select('restaurant_id')
      .eq('bridge_token', providedToken)
      .eq('active', true)
    if (printerErr) {
      return json({ error: printerErr.message }, 500)
    }
    const restaurantIds = [...new Set((printers ?? []).map((p: any) => p.restaurant_id))]
    // A token shared by two restaurants is ambiguous: reject it
    if (restaurantIds.length === 1) restaurantId = restaurantIds[0]
  }

  if (!restaurantId) {
    return json({ error: 'Unauthorized' }, 401)
  }

  let action: string = 'pull'
  let body: any = null
  if (req.method === 'POST') {
    try {
      body = await req.json()
      if (body?.action) action = body.action
    } catch {
      // empty body -> default pull
    }
  }

  try {
    if (action === 'pull') {
      const { data: candidates, error: selErr } = await supabase
        .from('print_jobs')
        .select('id')
        .eq('restaurant_id', restaurantId)
        .eq('status', 'pending')
        .order('created_at', { ascending: true })
        .limit(10)
      if (selErr) throw selErr

      const ids = (candidates ?? []).map((r: any) => r.id)
      if (ids.length === 0) return json([])

      // Atomic claim: UPDATE ... WHERE status='pending' ... RETURNING.
      // Only the rows this request flipped to 'printing' come back.
      const { data: claimed, error: updErr } = await supabase
        .from('print_jobs')
        .update({ status: 'printing' })
        .in('id', ids)
        .eq('status', 'pending')
        .eq('restaurant_id', restaurantId)
        .select(JOB_COLUMNS)
      if (updErr) throw updErr

      const jobs = (claimed ?? []).sort((a: any, b: any) =>
        a.created_at < b.created_at ? -1 : a.created_at > b.created_at ? 1 : 0,
      )
      return json(jobs)
    }

    if (action === 'ack') {
      const id = body?.id
      const ok = body?.ok
      if (!id || typeof ok !== 'boolean') {
        return json({ error: 'Missing id or ok' }, 400)
      }
      const patch: Record<string, unknown> = ok
        ? { status: 'done', printed_at: new Date().toISOString() }
        : { status: 'error' }
      const { data: updated, error } = await supabase
        .from('print_jobs')
        .update(patch)
        .eq('id', id)
        .eq('restaurant_id', restaurantId)
        .select('id')
      if (error) throw error
      if (!updated || updated.length === 0) {
        return json({ error: 'Job not found' }, 404)
      }
      return json({ success: true })
    }

    return json({ error: 'Unknown action' }, 400)
  } catch (e) {
    return json({ error: (e as Error).message }, 500)
  }
})
