import { create } from 'zustand'
import axios from 'axios'
import { Note } from '@prisma/client'

interface NotesState {
  notes: Note[]
  isLoading: boolean
  error: string | null
  fetchNotes: () => Promise<void>
  addNote: (title: string, content: string, mood?: string) => Promise<void>
  updateNote: (id: string, title: string, content: string, mood?: string) => Promise<void>
  deleteNote: (id: string) => Promise<void>
}

export const useNotesStore = create<NotesState>((set) => ({
  notes: [],
  isLoading: false,
  error: null,
  fetchNotes: async () => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.get('/api/notes')
      set({ notes: response.data })
    } catch (error) {
      set({ error: 'Failed to fetch notes' })
    } finally {
      set({ isLoading: false })
    }
  },
  addNote: async (title, content, mood = "neutral") => {
    try {
      const response = await axios.post('/api/notes', { title, content, mood })
      set((state) => ({ notes: [response.data, ...state.notes] }))
    } catch (error) {
      throw new Error('Failed to add note')
    }
  },
  updateNote: async (id, title, content, mood) => {
    try {
      const response = await axios.put(`/api/notes/${id}`, { title, content, mood })
      set((state) => ({
        notes: state.notes.map((note) =>
          note.id === id ? response.data : note
        ),
      }))
    } catch (error) {
      throw new Error('Failed to update note')
    }
  },
  deleteNote: async (id) => {
    try {
      await axios.delete(`/api/notes/${id}`)
      set((state) => ({
        notes: state.notes.filter((note) => note.id !== id),
      }))
    } catch (error) {
      throw new Error('Failed to delete note')
    }
  },
}))
