"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Mountain, ArrowRight, ShieldCheck } from "lucide-react";

const signupSchema = z.object({
  name: z.string().min(2, { message: "IDENT_TOO_SHORT" }),
  email: z.string().email({ message: "INVALID_COMMS_ADDR" }),
  password: z.string().min(8, { message: "INSUFFICIENT_ENTROPY" }),
});

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: z.infer<typeof signupSchema>) => {
    setError(null);
    const { data: signUpData, error: signUpError } = await signUp.email({
      email: data.email,
      password: data.password,
      name: data.name,
    });

    if (signUpError) {
      setError(signUpError.message || "UPLINK_FAILURE");
      return;
    }

    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-6 overflow-hidden bg-transparent">
      {/* Tactical Background Elements */}
      <div className="fixed inset-0 z-[-1]">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-accent/10 rounded-full blur-[140px] animate-pulse" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md glass-card p-12 rounded-[3.5rem] relative z-10 border-white/10"
      >
        <div className="flex flex-col items-center mb-12">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 180 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="p-4 bg-primary/20 rounded-2xl mb-6 neon-glow"
          >
            <Mountain className="w-10 h-10 text-primary" />
          </motion.div>
          <h1 className="text-4xl font-black tracking-tighter uppercase italic mb-2 italic">Initiate Zenith</h1>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground/60 text-center">Establish your secure neural link</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="space-y-3">
            <Label htmlFor="name" className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50 ml-1">Universal_ID</Label>
            <Input 
              id="name" 
              placeholder="OPERATIVE_NAME" 
              className="h-14 rounded-2xl glass border-white/10 px-6 focus:neon-glow transition-all font-bold uppercase tracking-widest text-xs" 
              {...register("name")} 
            />
            {errors.name && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] font-black text-destructive ml-1 uppercase tracking-widest">{errors.name.message}</motion.p>}
          </div>

          <div className="space-y-3">
            <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50 ml-1">Comms_Channel</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="UPLINK@ZENITH.COM" 
              className="h-14 rounded-2xl glass border-white/10 px-6 focus:neon-glow transition-all font-bold uppercase tracking-widest text-xs" 
              {...register("email")} 
            />
            {errors.email && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] font-black text-destructive ml-1 uppercase tracking-widest">{errors.email.message}</motion.p>}
          </div>

          <div className="space-y-3">
            <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50 ml-1">Pass_Code</Label>
            <Input 
              id="password" 
              type="password" 
              className="h-14 rounded-2xl glass border-white/10 px-6 focus:neon-glow transition-all" 
              {...register("password")} 
            />
            {errors.password && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] font-black text-destructive ml-1 uppercase tracking-widest">{errors.password.message}</motion.p>}
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }} 
              animate={{ opacity: 1, x: 0 }}
              className="p-4 bg-destructive/10 border border-destructive/20 rounded-2xl text-[10px] font-black text-destructive text-center uppercase tracking-widest"
            >
              CRITICAL_ERR: {error}
            </motion.div>
          )}

          <Button 
            type="submit" 
            className="w-full h-16 rounded-2xl text-sm font-black bg-primary hover:neon-glow hover:scale-[1.02] active:scale-[0.98] transition-all group uppercase italic tracking-widest" 
            disabled={isSubmitting}
          >
            {isSubmitting ? "Linking..." : "Establish Link"}
            <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
          </Button>
        </form>

        <div className="mt-12 pt-10 border-t border-white/5 flex flex-col items-center gap-6">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50">
            Already registered? 
            <Link href="/login" className="ml-3 text-primary hover:text-primary/80 transition-colors">
              Access Vault
            </Link>
          </p>
          <div className="flex gap-3">
            <div className="h-1 w-8 bg-primary/20 rounded-full" />
            <div className="h-1 w-8 bg-primary/20 rounded-full" />
            <div className="h-1 w-8 bg-primary/20 rounded-full" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}


