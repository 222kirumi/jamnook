import { useState } from 'react'
import { BsCaretLeftFill, BsPlusLg, BsXLg, BsTrashFill } from 'react-icons/bs'
import { getColor } from '../data/colors'
import ColorPicker from './ColorPicker'

// Full-screen to-do list: tick, add and remove items, change color, delete the list
export default function ListEditor({ note, onChange, onToggle, onAdd, onRemove, onDelete, onBack }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const c = getColor(note.color)

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) {
      setError('Please type an item first.')
      return
    }
    onAdd(text.trim())
    setText('')
    setError('')
  }

  return (
    <div className="flex h-full p-2">
      <section className="flex min-w-0 flex-1 flex-col rounded-2xl border p-4 shadow-xl"
        style={{ background: c.bg, borderColor: c.border, color: c.text }}>
        <div className="flex items-center gap-2 border-b" style={{ borderColor: c.border }}>
          <input value={note.title} onChange={(e) => onChange({ title: e.target.value })} aria-label="List title"
            className="min-w-0 flex-1 bg-transparent py-2 text-lg font-semibold outline-none" />
          <button onClick={onBack} aria-label="Back to the board"><BsCaretLeftFill /></button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 py-2">
          <ColorPicker value={note.color} onChange={(color) => onChange({ color })} />
          <button onClick={onDelete} className="flex items-center gap-1 rounded-full bg-white/50 px-3 py-1 text-sm">
            <BsTrashFill /> Delete
          </button>
        </div>

        <ul className="mb-2 flex-1 overflow-y-auto">
          {note.items.map((it) => (
            <li key={it.id} className="flex items-center gap-2 border-b py-1.5" style={{ borderColor: c.border + '40' }}>
              <input type="checkbox" checked={it.done} onChange={() => onToggle(it.id)} className="h-5 w-5" />
              <span className={`flex-1 ${it.done ? 'line-through opacity-60' : ''}`}>{it.text}</span>
              <button onClick={() => onRemove(it.id)} aria-label="Remove item"><BsXLg /></button>
            </li>
          ))}
        </ul>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add an item"
            className="min-w-0 flex-1 rounded-full bg-white/60 px-4 py-2 outline-none" />
          <button type="submit" className="flex items-center gap-1 rounded-full bg-white/60 px-4 py-2"><BsPlusLg /> Add</button>
        </form>
        {error && <p role="alert" className="mt-1 text-sm text-red-700">{error}</p>}
      </section>
    </div>
  )
}
