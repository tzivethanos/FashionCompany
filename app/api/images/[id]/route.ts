import { cookies } from 'next/headers'
import { verifyToken } from '@/lib/auth'
import { createServerClient } from '@/lib/supabase/server'

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const token = cookies().get('admin_token')?.value
  if (!token || !(await verifyToken(token))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = params
  const supabase = createServerClient()

  const { data: image, error: fetchError } = await supabase
    .from('images')
    .select('*')
    .eq('id', id)
    .single()

  if (fetchError || !image) {
    return Response.json({ error: 'Image not found' }, { status: 404 })
  }

  const { error: storageError } = await supabase.storage
    .from('fashion-images')
    .remove([image.storage_path])

  if (storageError) {
    return Response.json({ error: storageError.message }, { status: 500 })
  }

  const { error: dbError } = await supabase.from('images').delete().eq('id', id)

  if (dbError) {
    return Response.json({ error: dbError.message }, { status: 500 })
  }

  return Response.json({ success: true })
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const token = cookies().get('admin_token')?.value
  if (!token || !(await verifyToken(token))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = params
  const supabase = createServerClient()

  const { data: existing, error: fetchError } = await supabase
    .from('images')
    .select('*')
    .eq('id', id)
    .single()

  if (fetchError || !existing) {
    return Response.json({ error: 'Image not found' }, { status: 404 })
  }

  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null

    if (!file) {
      return Response.json({ error: 'file is required' }, { status: 400 })
    }

    if (!file.type.startsWith('image/')) {
      return Response.json({ error: 'File must be an image' }, { status: 400 })
    }

    if (file.size > 10 * 1024 * 1024) {
      return Response.json({ error: 'File too large — 10MB max' }, { status: 400 })
    }

    await supabase.storage.from('fashion-images').remove([existing.storage_path])

    const { randomUUID } = await import('crypto')
    const ext = file.name.split('.').pop() ?? 'jpg'
    const path = `${existing.category}/${Date.now()}-${randomUUID()}.${ext}`
    const buffer = Buffer.from(await file.arrayBuffer())

    const { error: uploadError } = await supabase.storage
      .from('fashion-images')
      .upload(path, buffer, { contentType: file.type, upsert: false })

    if (uploadError) {
      return Response.json({ error: uploadError.message }, { status: 500 })
    }

    const { data: urlData } = supabase.storage.from('fashion-images').getPublicUrl(path)

    const { data: image, error: dbError } = await supabase
      .from('images')
      .update({ url: urlData.publicUrl, storage_path: path })
      .eq('id', id)
      .select()
      .single()

    if (dbError) {
      return Response.json({ error: dbError.message }, { status: 500 })
    }

    return Response.json({ image })
  } catch {
    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}
