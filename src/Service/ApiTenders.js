import { supabase } from './supabase'

export async function fetchTendersFromDB({ region, catagory, published, title, status, language }) {
  let query = supabase
    .from('tenders')
    .select('*')
    .order('created_at', { ascending: false })

  if (title && title.trim())            query = query.ilike('title', `%${title.trim()}%`)
  if (region && region !== "All")       query = query.eq('region', region)
  if (catagory && catagory !== "All")   query = query.eq('category', catagory)
  if (status && status !== "All")       query = query.eq('status', status)
  if (language && language !== "All")   query = query.eq('language', language)

  if (published === "Today") {
    const today = new Date().toISOString().split('T')[0]
    query = query.gte('created_at', today)
  }
  if (published === "This Week") {
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    query = query.gte('created_at', weekAgo.toISOString().split('T')[0])
  }
  if (published === "This Month") {
    const monthAgo = new Date()
    monthAgo.setMonth(monthAgo.getMonth() - 1)
    query = query.gte('created_at', monthAgo.toISOString().split('T')[0])
  }

  const { data, error } = await query
  if (error) throw new Error(error.message)
  return data ?? []
}