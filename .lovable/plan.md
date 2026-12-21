# Puente de impresión multi-restaurante

## Objetivo

Que el puente de impresión sirva a varios restaurantes, cada uno con su propio token, sin que la Raspberry de Qori note ningún cambio.

## Qué cambia

Solo un archivo: `supabase/functions/print-bridge/index.ts`. No se toca la app, ni otras funciones, ni tablas, ni políticas, ni secretos.

1. Autenticación
   - Si `x-bridge-token` coincide con el secreto `PRINT_BRIDGE_TOKEN`, el restaurante es Qori (`caf52957-16f5-433b-8bd3-297e8bc343c4`).
   - Si no, se busca el token en `printers.bridge_token` con `active = true` y se usa el `restaurant_id` de esa impresora.
   - Sin coincidencia, o sin token: 401 `{ "error": "Unauthorized" }`, igual que ahora.
2. `pull`
   - Solo trabajos `pending` de ese restaurante, los 10 más antiguos.
   - Se reclaman con un único `UPDATE ... WHERE id IN (...) AND status = 'pending' AND restaurant_id = ... RETURNING id, destination, content, created_at`. Se devuelve solo lo que ese UPDATE reclamó, así dos peticiones simultáneas no reciben el mismo trabajo.
3. `ack`
   - Solo actualiza el trabajo si es de ese restaurante. Si no lo es, o no existe, responde 404 `{ "error": "Job not found" }` y no cambia nada.

## Qué no cambia para la Raspberry de Qori

- Mismo header `x-bridge-token` y mismo token.
- Mismas acciones `pull` (GET o POST) y `ack` (POST con `id` y `ok`).
- Misma respuesta de `pull`: lista de `{ id, destination, content, created_at }`, ordenada de más antiguo a más nuevo.
- Misma respuesta de `ack`: `{ "success": true }`.
- Mismos errores 400, 401 y 500.

Una diferencia de fondo, que es justo la buscada: hoy la Raspberry de Qori recoge los trabajos pendientes de todos los restaurantes; después solo recogerá los de Qori.

## Decisiones que conviene conocer

- Si el mismo token aparece en impresoras activas de dos restaurantes distintos, se rechaza con 401 en vez de elegir uno al azar.
- Un `ack` sobre un trabajo ajeno pasa de `{ "success": true }` a 404. A Qori no le afecta porque solo confirmará trabajos propios.
- Estado actual comprobado: ninguna impresora tiene `bridge_token` guardado (hay 2 impresoras, una de Qori y otra de otro restaurante). Hasta que se guarde un token en la impresora de otro restaurante, solo funcionará el token de Qori.
- No hay trabajos sin restaurante en la cola, así que el filtro no deja nada huérfano.

## Comprobación tras aplicar

- Llamar a `pull` con el token de Qori: responde 200 con una lista.
- Llamar con un token inventado: responde 401.
- Encolar un trabajo de prueba en otro restaurante y confirmar que el `pull` de Qori no lo devuelve. Esto necesita tu visto bueno, porque escribe en la cola real.

## Detalles técnicos: código final de la función

```ts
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
```
