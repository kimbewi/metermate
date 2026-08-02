import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import AdminDashboard from '@/components/AdminDashboard'
import UserDashboard from '@/components/UserDashboard'

export default async function Home() {
  const supabase = await createClient()

  // 1. Check if someone is logged in
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  // If there's no user, or their session expired, kick them to login
  if (authError || !user) {
    redirect('/login')
  }

  // 2. Fetch their specific profile to find their role
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  // 3. THE TRAFFIC COP LOGIC
  // If they are an Admin, serve them the Admin component
  if (profile?.role === 'Admin') {
    return <AdminDashboard profile={profile} />
  }

  // Otherwise, serve them the standard User component
  return <UserDashboard profile={profile} />
}