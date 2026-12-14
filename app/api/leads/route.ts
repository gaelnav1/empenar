import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createAdminClient } from '@/lib/supabase/admin'

const schema = z.object({
  valuationId: z.string().uuid(),
  name: z.string().min(2).max(120),
  phone: z.string().min(8).max(25),
  email: z.string().email().optional(),
  city: z.string().max(120).optional(),
  state: z.string().max(120).optional(),
  consent: z.literal(true)
})

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json())
  if (!parsed.success) return NextResponse.json({ error: 'invalid_request' }, { status: 400 })
  const supabase = createAdminClient()
  const { data, error } = await supabase.from('leads').insert({
    valuation_id: parsed.data.valuationId,
    name: parsed.data.name,
    phone: parsed.data.phone,
    email: parsed.data.email,
    city: parsed.data.city,
    state: parsed.data.state,
    consent_version: 'v1',
    status: 'new'
  }).select('id').single()
  if (error) return NextResponse.json({ error: 'storage_error' }, { status: 500 })
  return NextResponse.json(data, { status: 201 })
}
