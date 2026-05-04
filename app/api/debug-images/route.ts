import { createServerClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    const supabase = createServerClient()
    const { data, error } = await supabase
      .from('images')
      .select('id, category, url, storage_path, created_at')
      .limit(10)

    if (error) {
      return Response.json({
        sample: null,
        error: error.message,
        hint: 'Check SUPABASE_SERVICE_ROLE_KEY in .env.local',
      })
    }

    return Response.json({
      count: data?.length ?? 0,
      sample: data,
    })
  } catch (err) {
    return Response.json({ sample: null, error: String(err) })
  }
}
