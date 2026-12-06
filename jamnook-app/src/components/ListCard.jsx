import { BsTrashFill } from 'react-icons/bs'
import { getColor } from '../data/colors'

// Widget for a to-do list. Tick items right on the card, click elsewhere to open it.
export default function ListCard({ note, onToggle, onOpen, onDelete }) {
  const c = getColor(note.color)

  return (
    <div role="button" tabIndex={0} onClick={onOpen} onKeyDown={(e) => e.key === 'Enter' && onOpen()}
      className="relative min-h-60 w-44 cursor-pointer rounded-xl p-4 text-[15px] shadow-lg"
      style={{ background: c.bg, color: c.text }}>
      <button onClick={(e) => { e.stopPropagation(); onDelete() }} aria-label="Delete list"
        className="absolute right-2 top-2 rounded p-1 opacity-60 hover:opacity-100"><BsTrashFill /></button>
      <h2 className="mb-3 pr-6 text-sm font-semibold uppercase">{note.title}</h2>
      {note.items.length === 0 && <p>No items yet</p>}
      {note.items.slice(0, 4).map((it) => (
        <label key={it.id} onClick={(e) => e.stopPropagation()} className="mb-1 flex items-start gap-2">
          <input type="checkbox" checked={it.done} onChange={() => onToggle(it.id)} className="mt-1" />
          <span className={it.done ? 'line-through opacity-60' : ''}>{it.text}</span>
        </label>
      ))}
      {note.items.length > 4 && <p>..........</p>}
    </div>
  )
}
