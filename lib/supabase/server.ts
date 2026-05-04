import { createClient } from '@supabase/supabase-js'

export function createServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !key || url.includes('ΒΑΛΕ') || url.includes('placeholder')) {
    throw new Error('Supabase env vars not configured')
  }

  return createClient(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? ''
  return (
    url.length > 0 &&
    key.length > 0 &&
    !url.includes('placeholder') &&
    !url.includes('ΒΑΛΕ') &&
    !key.includes('ΒΑΛΕ')
  )
}
