import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Notes from './notes'
import { logout } from '../login/actions'
import Link from 'next/link'

export default async function DashboardPage() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return redirect('/login')
  }

  const { data: notes } = await supabase.from('notes').select().order('id', { ascending: false })

  return (
    <div className="min-h-screen bg-background relative selection:bg-brand/30">
      {/* Background glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-screen-xl h-[500px] bg-brand/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      <header className="sticky top-0 z-20 border-b border-border/50 bg-background/60 backdrop-blur-xl">
        <div className="container mx-auto max-w-6xl flex h-20 items-center justify-between px-6">
          <div className="flex items-center gap-10">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="h-8 w-8 bg-gradient-to-br from-brand to-purple-500 rounded-lg flex items-center justify-center shadow-lg shadow-brand/20 group-hover:shadow-brand/40 transition-shadow">
                <div className="h-3 w-3 bg-white rounded-full"></div>
              </div>
              <span className="font-extrabold text-xl tracking-tight hidden sm:block">DekNek3D</span>
            </Link>
            <nav className="hidden md:flex gap-8">
              <span className="text-sm font-bold text-foreground transition-colors border-b-2 border-brand py-7">Workspace</span>
            </nav>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-bold leading-none">
                {user.user_metadata?.first_name ? `${user.user_metadata.first_name} ${user.user_metadata.last_name || ''}` : user.email?.split('@')[0]}
              </span>
              <span className="text-xs text-muted-foreground mt-1.5 font-medium">{user.email}</span>
            </div>
            <div className="h-10 w-10 rounded-xl bg-card border border-border flex items-center justify-center text-sm font-bold text-brand shadow-sm uppercase">
              {user.user_metadata?.first_name ? user.user_metadata.first_name.charAt(0) : user.email?.charAt(0)}
            </div>
            <form action={logout}>
              <button className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors ml-2 bg-muted/50 hover:bg-muted px-4 py-2 rounded-lg">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-6xl px-6 py-12 animate-in fade-in duration-700">
        <div className="flex flex-col gap-3 mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight">Your Workspace</h1>
          <p className="text-lg text-muted-foreground">Capture ideas, manage tasks, and stay organized.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-4">
          <div className="lg:col-span-3">
            <div className="rounded-[2rem] border border-border/60 bg-card/40 backdrop-blur-md shadow-xl p-8 min-h-[500px]">
              <Notes notes={notes || []} />
            </div>
          </div>
          
          <div className="hidden lg:flex flex-col gap-6">
            <div className="rounded-3xl border border-border/60 bg-card/40 backdrop-blur-md p-6 shadow-xl">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">Overview</h3>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-background/50 border border-border/50">
                  <span className="text-sm font-medium text-muted-foreground">Notes</span>
                  <span className="text-xl font-bold">{notes?.length || 0}</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl bg-background/50 border border-border/50">
                  <span className="text-sm font-medium text-muted-foreground">Storage</span>
                  <span className="text-sm font-bold text-brand">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
