'use client'

import { useState, useRef, useEffect } from 'react'
import { createNote, deleteNote } from './actions'

type Note = {
  id: number
  title: string
}

type ToastData = {
  message: string
  type: 'success' | 'info'
}

export default function Notes({ notes }: { notes: Note[] }) {
  const [toast, setToast] = useState<ToastData | null>(null)
  const [noteToDelete, setNoteToDelete] = useState<number | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [toast])

  const handleCreate = async (formData: FormData) => {
    await createNote(formData)
    formRef.current?.reset()
    setToast({ message: 'Task added successfully!', type: 'success' })
  }

  const confirmDelete = async () => {
    if (noteToDelete !== null) {
      await deleteNote(noteToDelete)
      setNoteToDelete(null)
      setToast({ message: 'Task deleted successfully!', type: 'info' })
    }
  }

  return (
    <div className="flex flex-col w-full h-full relative">
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed bottom-6 right-6 px-6 py-3 rounded-2xl shadow-2xl font-bold text-sm animate-in slide-in-from-bottom-5 fade-in duration-300 z-50 flex items-center gap-3 border ${
          toast.type === 'success' 
            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
            : 'bg-primary/10 border-primary/20 text-primary'
        }`}>
          {toast.type === 'success' ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          )}
          {toast.message}
        </div>
      )}

      {/* Delete Confirmation Popup */}
      {noteToDelete !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in duration-200 p-4">
          <div className="w-full max-w-sm rounded-[2rem] border border-border/80 bg-card p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex flex-col gap-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 border border-red-500/20 mb-2">
                <svg className="h-7 w-7 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground">Delete Task</h3>
              <p className="text-sm text-muted-foreground font-medium">
                Are you sure you want to delete this task? This action cannot be undone.
              </p>
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => setNoteToDelete(null)}
                  className="flex-1 rounded-xl border border-border bg-transparent px-4 py-3 text-sm font-bold hover:bg-muted transition-colors focus-visible:outline-none"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 rounded-xl bg-red-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-red-500/20 hover:bg-red-600 transition-colors focus-visible:outline-none"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mb-8 flex flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight">Active Notes</h2>
      </div>

      <form ref={formRef} action={handleCreate} className="flex flex-col sm:flex-row gap-4 mb-8 relative">
        <div className="relative flex-1">
          <input
            type="text"
            name="title"
            placeholder="Type a new note here..."
            required
            className="flex h-14 w-full rounded-2xl border border-border/80 bg-background/50 px-5 py-2 text-base placeholder:text-muted-foreground/60 input-ring shadow-sm"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-2xl text-sm font-bold transition-all focus-visible:outline-none bg-foreground text-background shadow-lg hover:opacity-90 h-14 px-8 active:scale-[0.98] w-full sm:w-auto shrink-0"
        >
          Add Note
        </button>
      </form>

      <div className="flex-1 overflow-hidden">
        {notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center rounded-3xl border border-dashed border-border/60 bg-background/20">
            <div className="h-16 w-16 rounded-full bg-muted/50 border border-border flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Nothing here yet</h3>
            <p className="text-base text-muted-foreground max-w-sm">
              Your workspace is empty. Create your first note above.
            </p>
          </div>
        ) : (
          <ul className="flex flex-col gap-4">
            {notes.map((note) => (
              <li
                key={note.id}
                className="group flex justify-between items-center p-5 border border-border/60 rounded-2xl bg-background/40 hover:bg-background/80 hover:border-border transition-all animate-in fade-in slide-in-from-bottom-2 duration-300 shadow-sm hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="h-2 w-2 rounded-full bg-brand/50 group-hover:bg-brand transition-colors"></div>
                  <span className="font-semibold text-base sm:text-lg text-foreground/90">{note.title}</span>
                </div>
                <button
                  onClick={() => setNoteToDelete(note.id)}
                  type="button"
                  className="text-xs sm:text-sm text-red-400 hover:text-red-500 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all px-4 py-2 rounded-xl hover:bg-red-500/10 font-bold"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
