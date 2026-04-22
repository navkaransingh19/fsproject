"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut, useSession } from "@/lib/auth-client";
import { useNotesStore } from "@/store/useNotesStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Trash2, Plus, Search, LogOut, Sparkles, Mountain, 
  Smile, Zap, Meh, Maximize2, X, ChevronLeft, 
  MoreHorizontal, Moon, Sun, Monitor
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const MOODS = [
  { id: "calm", icon: <Smile className="w-4 h-4" />, color: "text-emerald-500", bg: "bg-emerald-500/10", label: "Calm" },
  { id: "energy", icon: <Zap className="w-4 h-4" />, color: "text-orange-500", bg: "bg-orange-500/10", label: "Energy" },
  { id: "focus", icon: <Mountain className="w-4 h-4" />, color: "text-indigo-500", bg: "bg-indigo-500/10", label: "Focus" },
  { id: "neutral", icon: <Meh className="w-4 h-4" />, color: "text-slate-500", bg: "bg-slate-500/10", label: "Neutral" },
];

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const { notes, fetchNotes, addNote, updateNote, deleteNote, isLoading } = useNotesStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ title: "", content: "", mood: "neutral" });
  const [isFocused, setIsFocused] = useState(false);
  const [focusNote, setFocusNote] = useState<any>(null);

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/login");
    }
  }, [session, isPending, router]);

  useEffect(() => {
    if (session) {
      fetchNotes();
    }
  }, [session, fetchNotes]);

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#6366f1", "#4f46e5"],
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return;

    if (editingId) {
      await updateNote(editingId, formData.title, formData.content, formData.mood);
      setEditingId(null);
    } else {
      await addNote(formData.title, formData.content, formData.mood);
      triggerConfetti();
    }
    setFormData({ title: "", content: "", mood: "neutral" });
  };

  const handleEdit = (note: any) => {
    setEditingId(note.id);
    setFormData({ title: note.title, content: note.content, mood: note.mood || "neutral" });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isPending || !session) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-primary font-medium tracking-widest text-xs uppercase"
        >
          Securing Access...
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent pb-20">
      {/* Simple Premium Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Mountain className="w-5 h-5 text-primary" />
            <span className="font-bold tracking-tight text-lg">Zenith</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-xs font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full">
              {session.user.name || "Member"}
            </div>
            <Button variant="ghost" size="sm" onClick={handleSignOut} className="text-muted-foreground hover:text-foreground">
              <LogOut className="w-4 h-4 mr-2" />
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-16">
        {/* Simple & Clean Note Input */}
        <section className="max-w-2xl mx-auto">
          <motion.div layout className="glass-card rounded-2xl p-8 border">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Capture a highlight..."
                  className="bg-transparent border-none text-2xl font-bold p-0 focus-visible:ring-0 placeholder:text-muted-foreground/30"
                  required
                />
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="The details go here..."
                  className="w-full bg-transparent border-none resize-none min-h-[120px] focus:outline-none text-lg text-foreground/80 placeholder:text-muted-foreground/30"
                  required
                />
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pt-4 border-t">
                {/* Mood Selector - Unique Feature */}
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mr-2">Mood:</span>
                  <div className="flex gap-1">
                    {MOODS.map((mood) => (
                      <button
                        key={mood.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, mood: mood.id })}
                        className={`p-2 rounded-lg transition-all ${
                          formData.mood === mood.id 
                            ? `${mood.bg} ${mood.color} ring-1 ring-inset ring-current` 
                            : "hover:bg-secondary text-muted-foreground"
                        }`}
                        title={mood.label}
                      >
                        {mood.icon}
                      </button>
                    ))}
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full sm:w-auto rounded-xl px-8 h-12 text-sm font-bold bg-primary shadow-sm hover:opacity-90 active:scale-95 transition-all"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  {editingId ? "Update Highlight" : "Save Highlight"}
                </Button>
              </div>
            </form>
          </motion.div>
        </section>

        {/* Notes Grid */}
        <div className="space-y-10">
          <div className="flex flex-col sm:flex-row justify-between items-baseline gap-6 border-b pb-6">
            <div className="flex items-center gap-3">
              <h3 className="text-2xl font-bold tracking-tight">Your Library</h3>
              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">
                {notes.length}
              </span>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                placeholder="Filter notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-10 rounded-full border-none bg-secondary/50 focus:bg-secondary transition-all text-sm"
              />
            </div>
          </div>

          <AnimatePresence mode="popLayout">
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredNotes.map((note, index) => {
                const mood = MOODS.find(m => m.id === note.mood) || MOODS[3];
                return (
                  <motion.div
                    key={note.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: index * 0.05 }}
                    className={`group glass-card rounded-2xl p-8 border hover:shadow-md transition-all relative ${
                      note.mood ? `mood-glow-${note.mood}` : ""
                    }`}
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div className={`p-1.5 rounded-lg ${mood.bg} ${mood.color}`}>
                        {mood.icon}
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setFocusNote(note)}
                          className="h-8 w-8 rounded-lg hover:bg-primary/10"
                        >
                          <Maximize2 className="w-3.5 h-3.5 text-muted-foreground hover:text-primary" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(note)}
                          className="h-8 w-8 rounded-lg hover:bg-primary/10"
                        >
                          <Plus className="w-3.5 h-3.5 text-muted-foreground hover:text-primary" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => deleteNote(note.id)}
                          className="h-8 w-8 rounded-lg hover:bg-destructive/10"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-muted-foreground hover:text-destructive" />
                        </Button>
                      </div>
                    </div>
                    
                    <h4 className="text-xl font-bold mb-3 tracking-tight group-hover:text-primary transition-colors">
                      {note.title}
                    </h4>
                    <p className="text-sm font-medium text-muted-foreground/80 line-clamp-4 leading-relaxed flex-1">
                      {note.content}
                    </p>
                    
                    <div className="mt-8 pt-6 border-t border-secondary flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50">
                        {new Date(note.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                      </span>
                      <div className="flex gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Focus Mode - Unique Feature */}
      <AnimatePresence>
        {focusNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <motion.div
              layoutId={focusNote.id}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="max-w-3xl w-full glass-card p-12 rounded-[2rem] border relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0" />
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setFocusNote(null)}
                className="absolute top-6 right-6 h-10 w-10 rounded-full hover:bg-secondary"
              >
                <X className="w-5 h-5" />
              </Button>

              <div className="mb-10 flex items-center gap-3">
                <div className={`p-2 rounded-xl border ${MOODS.find(m => m.id === focusNote.mood)?.bg} ${MOODS.find(m => m.id === focusNote.mood)?.color}`}>
                  {MOODS.find(m => m.id === focusNote.mood)?.icon}
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Focus Session</span>
              </div>

              <h2 className="text-4xl font-black mb-8 tracking-tight">{focusNote.title}</h2>
              <div className="prose prose-slate dark:prose-invert max-w-none">
                <p className="text-xl leading-relaxed text-foreground/90 whitespace-pre-wrap">{focusNote.content}</p>
              </div>

              <div className="mt-16 flex items-center justify-between pt-10 border-t">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest">Metadata</p>
                    <p className="text-[10px] text-muted-foreground">{focusNote.content.split(' ').length} CHUNKS • {Math.ceil(focusNote.content.length / 500)} MIN READ</p>
                  </div>
                </div>
                <Button variant="outline" className="rounded-xl px-6 h-12 font-bold" onClick={() => setFocusNote(null)}>
                  Close Session
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

