import { cookies } from 'next/headers'
import { verifyToken } from '@/lib/auth'
import { createServerClient, isSupabaseConfigured } from '@/lib/supabase/server'
import { randomUUID } from 'crypto'
import { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  if (!isSupabaseConfigured()) {
    console.log('GET /api/images — Supabase not configured, returning empty')
    return Response.json({ images: [] })
  }

  try {
    const category = request.nextUrl.searchParams.get('category')
    console.log('=== FETCH DEBUG === category:', category)

    const supabase = createServerClient()

    let query = supabase
      .from('images')
      .select('*')
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: false })

    if (category && ['women', 'men', 'kids'].includes(category)) {
      query = query.eq('category', category)
    }

    const { data, error } = await query

    if (error) {
      console.error('GET images error:', error)
      return Response.json({ images: [], error: error.message }, { status: 500 })
    }

    console.log('GET /api/images — found:', data?.length ?? 0, '| first URL:', data?.[0]?.url ?? 'none')
    return Response.json({ images: data ?? [] })

  } catch (err) {
    console.error('GET /api/images unexpected error:', err)
    return Response.json({ images: [] }, { status: 500 })
  }
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return Response.json({ error: 'Supabase not configured — fill in .env.local' }, { status: 503 })
  }

  const token = cookies().get('admin_token')?.value
  if (!token || !(await verifyToken(token))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null
    const category = formData.get('category') as string | null
    const alt = (formData.get('alt') as string) || ''

    if (!file || !category) {
      return Response.json({ error: 'file and category are required' }, { status: 400 })
    }

    if (!['women', 'men', 'kids'].includes(category)) {
      return Response.json({ error: 'Invalid category' }, { status: 400 })
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg']
    if (!allowedTypes.includes(file.type)) {
      return Response.json({ error: 'Invalid file type. Use JPG, PNG or WebP.' }, { status: 400 })
    }

    if (file.size > 10 * 1024 * 1024) {
      return Response.json({ error: 'File too large — 10MB max' }, { status: 400 })
    }

    const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg'
    const uniqueName = `${Date.now()}-${randomUUID()}.${ext}`
    const storagePath = `${category}/${uniqueName}`
    const buffer = Buffer.from(await file.arrayBuffer())

    const supabase = createServerClient()

    const { error: uploadError } = await supabase.storage
      .from('fashion-images')
      .upload(storagePath, buffer, { contentType: file.type, upsert: false })

    if (uploadError) {
      console.error('Storage upload error:', uploadError)
      return Response.json({ error: uploadError.message }, { status: 500 })
    }

    const { data: urlData } = supabase.storage
      .from('fashion-images')
      .getPublicUrl(storagePath)

    const publicUrl = urlData.publicUrl
    console.log('=== UPLOAD DEBUG === Saving to DB — URL:', publicUrl)

    const { data: image, error: dbError } = await supabase
      .from('images')
      .insert({ category, url: publicUrl, storage_path: storagePath, alt, display_order: 0 })
      .select()
      .single()

    if (dbError) {
      console.error('DB insert error:', dbError)
      await supabase.storage.from('fashion-images').remove([storagePath])
      return Response.json({ error: dbError.message }, { status: 500 })
    }

    console.log('=== UPLOAD DEBUG === DB insert OK — image id:', image?.id)
    return Response.json({ image }, { status: 201 })

  } catch (err) {
    console.error('POST /api/images unexpected error:', err)
    return Response.json({ error: 'Unexpected server error' }, { status: 500 })
  }
}
