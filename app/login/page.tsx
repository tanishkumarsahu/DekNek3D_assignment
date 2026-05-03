'use client'

import { login } from './actions'
import Link from 'next/link'
import { useState, useActionState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, null)
  const searchParams = useSearchParams()
  const successMessage = searchParams.get('message')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  return (
    <form action={formAction} className="flex-1 flex flex-col w-full gap-5 text-foreground">
      <div className="space-y-2.5">
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1" htmlFor="email">
          Email Address
        </label>
        <input
          className="flex h-12 w-full rounded-xl border border-border bg-card/50 px-4 py-2 text-sm placeholder:text-muted-foreground/50 input-ring"
          name="email"
          type="email"
          placeholder="hello@deknek3d.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      
      <div className="space-y-2.5">
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1" htmlFor="password">
          Password
        </label>
        <input
          className="flex h-12 w-full rounded-xl border border-border bg-card/50 px-4 py-2 text-sm placeholder:text-muted-foreground/50 input-ring"
          type="password"
          name="password"
          placeholder="••••••••"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      
      <div className="flex flex-col gap-3 mt-6">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center justify-center rounded-xl font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90 h-12 px-4 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {isPending ? 'Signing In...' : 'Sign In'}
        </button>
      </div>

      <div className="mt-6 text-center text-sm text-muted-foreground">
        Don't have an account?{' '}
        <Link href="/signup" className="font-bold text-primary hover:underline">
          Sign up here
        </Link>
      </div>

      {state?.error && (
        <div className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center font-medium animate-in fade-in">
          {state.error}
        </div>
      )}

      {!state?.error && successMessage && (
        <div className="mt-4 p-4 rounded-xl bg-primary/10 border border-primary/20 text-primary text-sm text-center font-medium animate-in fade-in">
          {successMessage}
        </div>
      )}
    </form>
  )
}

export default function LoginPage() {
  return (
    <div className="flex-1 flex flex-col w-full min-h-screen items-center justify-center p-6 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brand/5 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-purple-500/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="absolute top-8 left-8 z-10">
        <Link href="/" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Back
        </Link>
      </div>

      <div className="w-full max-w-md p-8 sm:p-12 glass rounded-[2rem] animate-in fade-in slide-in-from-bottom-8 duration-700 z-10">
        <div className="flex flex-col space-y-3 text-center mb-10">
          <h1 className="text-3xl font-bold tracking-tight">DekNek3D</h1>
          <p className="text-sm text-muted-foreground font-medium">Access your secure workspace</p>
        </div>

        <Suspense fallback={<div className="h-40 flex items-center justify-center text-muted-foreground">Loading form...</div>}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  )
}
