import { supabase } from './supabase'

export async function signupApi({ email, password, firstName, lastName, phone, company, plan }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { firstName, lastName, phone, company, plan }
    }
  })
  if (error) {
  console.error("Full Supabase error:", error)
  throw error
}
}

export async function loginApi({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw new Error(error.message)
  return data
}

{/*export async function logoutApi() {
  const { error } = await supabase.auth.signOut()
  if (error) throw new Error(error.message)
}
*/}
export async function getCurrentUser() {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return null
  const { data: { user } } = await supabase.auth.getUser()
  return user
}