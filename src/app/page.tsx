import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap, Shield, Globe, Mountain, Search } from "lucide-react";
import * as motion from "framer-motion/client";

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return (
    <div className="min-h-screen bg-transparent overflow-hidden">
      <nav className="max-w-7xl mx-auto px-6 py-10 flex justify-between items-center relative z-50">
        <div className="flex items-center gap-3">
          <Mountain className="w-6 h-6 text-primary" />
          <span className="text-xl font-bold tracking-tight">Zenith</span>
        </div>
        <div className="flex items-center gap-4">
          {session ? (
            <Link href="/dashboard">
              <Button className="rounded-full bg-primary px-8 h-12 font-bold shadow-lg shadow-primary/20">
                Go to Workspace
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/login" className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
                Sign In
              </Link>
              <Link href="/signup">
                <Button className="rounded-full bg-primary px-8 h-12 font-bold shadow-lg shadow-primary/20">
                  Join Zenith
                </Button>
              </Link>
            </>
          )}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-24 pb-40 relative z-10">
        <section className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary text-primary text-[10px] font-bold uppercase tracking-widest mb-10">
              <Sparkles className="w-3.5 h-3.5" />
              Reimagining Thought Management
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.05]">
              Capture with <span className="text-primary">intent.</span> <br />
              Reflect with <span className="italic">clarity.</span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-xl text-muted-foreground leading-relaxed mb-16">
              Zenith is a simple, elegant space for your most important ideas. Built for creators who value focus and intentionality.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href={session ? "/dashboard" : "/signup"}>
                <Button className="h-14 px-10 rounded-2xl text-lg font-bold bg-primary hover:translate-y-[-2px] transition-all shadow-xl shadow-primary/10">
                  {session ? "Enter Dashboard" : "Start your highlights"}
                  <ArrowRight className="w-5 h-5 ml-3" />
                </Button>
              </Link>
              <Button variant="outline" className="h-14 px-10 rounded-2xl text-lg font-bold border-border hover:bg-secondary">
                Learn more
              </Button>
            </div>
          </motion.div>

          <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: <Search className="w-6 h-6" />,
                title: "Mood Tracking",
                desc: "Tag your notes with intentional moods to reflect your state of mind."
              },
              {
                icon: <Maximize2 className="w-6 h-6" />,
                title: "Focus Mode",
                desc: "Eliminate distractions with a clean, full-screen reading and writing experience."
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "Simple Encryption",
                desc: "Your thoughts are yours alone. Securely stored and ready for whenever inspiration strikes."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-3xl border bg-card/50 hover:bg-card transition-all"
              >
                <div className="p-3 bg-secondary text-primary rounded-xl w-fit mb-8">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 tracking-tight">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <footer className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row justify-between items-center border-t border-border gap-10">
        <div className="flex items-center gap-3">
          <Mountain className="w-5 h-5 text-muted-foreground" />
          <span className="font-semibold text-muted-foreground/60">Zenith &copy; 2026</span>
        </div>
        <div className="flex gap-10 text-xs font-bold uppercase tracking-widest text-muted-foreground/40">
          <a href="#" className="hover:text-primary transition-colors">Privacy</a>
          <a href="#" className="hover:text-primary transition-colors">Ethics</a>
        </div>
      </footer>
    </div>
  );
}



