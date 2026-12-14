import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createAdminClient } from '@/lib/supabase/admin'

const schema = z.object({
  categorySlug: z.string().min(1),
  productSlug: z.string().optional(),
  description: z.string().max(2000).optional(),
  condition: z.enum(['new','excellent','good','fair','poor']).optional(),
  landingPath: z.string().max(500).optional()
})

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json())
  if (!parsed.success) return NextResponse.json({ error: 'invalid_request' }, { status: 400 })
  const supabase = createAdminClient()
  const { data, error } = await supabase.from('valuations').insert({
    user_description: parsed.data.description,
    condition: parsed.data.condition,
    landing_path: parsed.data.landingPath,
    status: 'started'
  }).select('id').single()
  if (error) return NextResponse.json({ error: 'storage_error' }, { status: 500 })
  return NextResponse.json(data, { status: 201 })
}
