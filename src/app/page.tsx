import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Youtube, Twitter, Linkedin, CheckCircle2 } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans selection:bg-primary/30">
      <header className="px-6 h-16 flex items-center justify-between border-b bg-white/50 dark:bg-zinc-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center space-x-2">
          <div className="size-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold shadow-lg shadow-primary/20">
            C
          </div>
          <span className="font-bold text-xl tracking-tight">Creator<span className="text-zinc-500 font-light">SaaS</span></span>
        </div>
        <nav className="hidden md:flex space-x-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
          <Link href="#testimonials" className="hover:text-primary transition-colors">Testimonials</Link>
        </nav>
        <div className="flex space-x-3">
          <Link href="/login">
            <Button variant="ghost" className="hidden sm:inline-flex">Sign In</Button>
          </Link>
          <Link href="/register">
            <Button>Get Started</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden px-6 lg:px-8 flex flex-col items-center text-center">
          <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
            <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-primary to-[#ff80b5] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)" }} />
          </div>

          <div className="inline-flex items-center rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/40 backdrop-blur px-3 py-1 text-sm font-medium mb-8 text-zinc-600 dark:text-zinc-300">
            <Sparkles className="h-4 w-4 mr-2 text-primary" />
            <span>Now with GPT-4 Omni intelligence</span>
          </div>

          <h1 className="max-w-4xl text-5xl font-extrabold tracking-tight sm:text-7xl mb-6 text-zinc-900 dark:text-white leading-[1.1]">
            Scale your content <br className="hidden sm:block" /> without losing your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">voice.</span>
          </h1>

          <p className="max-w-2xl text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 mb-10 leading-relaxed">
            Our AI analyzes your existing YouTube, Twitter, and LinkedIn profiles to craft scripts, tweets, and posts that sound exactly like you.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href="/register">
              <Button size="lg" className="w-full sm:w-auto text-base h-14 px-8 shadow-xl shadow-primary/20 hover:scale-105 transition-transform duration-300">
                Start for free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-base h-14 px-8 bg-white/50 dark:bg-zinc-900/50 backdrop-blur border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
              View Demo
            </Button>
          </div>
        </section>

        {/* LOGOS */}
        <section className="py-10 border-y bg-white/30 dark:bg-zinc-950/30 backdrop-blur">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <p className="text-center text-sm font-semibold text-zinc-500 mb-6 uppercase tracking-widest">Connect your favorite platforms</p>
            <div className="flex justify-center flex-wrap gap-8 sm:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="flex items-center space-x-2 text-xl font-bold"><Youtube /> <span>YouTube</span></div>
              <div className="flex items-center space-x-2 text-xl font-bold"><Twitter /> <span>Twitter</span></div>
              <div className="flex items-center space-x-2 text-xl font-bold"><Linkedin /> <span>LinkedIn</span></div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="py-24 sm:py-32 px-6 lg:px-8 bg-white dark:bg-zinc-950">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Simple, transparent pricing</h2>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">Everything you need to grow your social presence.</p>
          </div>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Free Tier */}
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 p-8 xl:p-10 hover:shadow-lg transition-shadow bg-zinc-50/50 dark:bg-zinc-900/50">
              <div className="flex items-center justify-between gap-x-4">
                <h3 className="text-lg font-semibold leading-8 text-zinc-900 dark:text-white">Free</h3>
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400">Perfect for creators just starting out.</p>
              <p className="mt-6 flex items-baseline gap-x-1">
                <span className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">$0</span>
                <span className="text-sm font-semibold leading-6 text-zinc-600 dark:text-zinc-400">/month</span>
              </p>
              <Link href="/register">
                <Button variant="outline" className="mt-6 w-full h-12">Get started</Button>
              </Link>
              <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                <li className="flex gap-x-3"><CheckCircle2 className="h-6 w-5 flex-none text-primary" /> 5 scripts per month</li>
                <li className="flex gap-x-3"><CheckCircle2 className="h-6 w-5 flex-none text-primary" /> 1 connected social profile</li>
                <li className="flex gap-x-3"><CheckCircle2 className="h-6 w-5 flex-none text-primary" /> Basic AI analysis</li>
              </ul>
            </div>

            {/* Pro Tier */}
            <div className="rounded-3xl border border-primary p-8 xl:p-10 shadow-xl shadow-primary/10 bg-white dark:bg-zinc-900 relative">
              <div className="absolute -top-4 right-8 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">Most Popular</div>
              <div className="flex items-center justify-between gap-x-4">
                <h3 className="text-lg font-semibold leading-8 text-primary">Pro</h3>
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-600 dark:text-zinc-400">For serious creators scaling their output.</p>
              <p className="mt-6 flex items-baseline gap-x-1">
                <span className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">$29</span>
                <span className="text-sm font-semibold leading-6 text-zinc-600 dark:text-zinc-400">/month</span>
              </p>
              <Link href="/register">
                <Button className="mt-6 w-full h-12 shadow-lg shadow-primary/20">Subscribe now</Button>
              </Link>
              <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                <li className="flex gap-x-3"><CheckCircle2 className="h-6 w-5 flex-none text-primary" /> Unlimited scripts</li>
                <li className="flex gap-x-3"><CheckCircle2 className="h-6 w-5 flex-none text-primary" /> Unlimited profiles</li>
                <li className="flex gap-x-3"><CheckCircle2 className="h-6 w-5 flex-none text-primary" /> Advanced persona tuning</li>
                <li className="flex gap-x-3"><CheckCircle2 className="h-6 w-5 flex-none text-primary" /> Priority support</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-12 px-6 lg:px-8 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm text-zinc-500">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="size-6 rounded bg-primary text-primary-foreground flex items-center justify-center font-bold">C</div>
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">CreatorSaaS</span>
          </div>
          <p>© {new Date().getFullYear()} CreatorSaaS Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
