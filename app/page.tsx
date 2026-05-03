import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 sm:p-12 md:p-24 selection:bg-brand/30">
      <main className="flex flex-col gap-10 items-center max-w-5xl w-full animate-in fade-in slide-in-from-bottom-10 duration-1000 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[400px] bg-brand/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>
        
        <div className="inline-flex items-center rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 text-sm font-medium text-brand backdrop-blur-md">
          <span className="relative flex h-2.5 w-2.5 mr-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand"></span>
          </span>
          Welcome to DekNek3D
        </div>
        
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl md:text-8xl text-center leading-[1.1]">
          Your digital <br />
          <span className="gradient-text">masterpiece.</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl text-center leading-relaxed">
          Crafted with absolute precision. A seamless workspace to organize, create, and elevate your productivity.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-5 mt-4 w-full sm:w-auto">
          <Link
            href="/login"
            className="rounded-2xl flex items-center justify-center bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(129,140,248,0.4)] text-base h-14 px-10 font-bold transition-all hover:-translate-y-1 w-full sm:w-auto"
          >
            Enter Workspace
          </Link>
          <Link
            href="/dashboard"
            className="rounded-2xl flex items-center justify-center border border-border bg-card/50 hover:bg-card text-foreground text-base h-14 px-10 font-bold transition-all hover:-translate-y-1 w-full sm:w-auto backdrop-blur-md"
          >
            Return to Dashboard
          </Link>
        </div>
      </main>
    </div>
  )
}
