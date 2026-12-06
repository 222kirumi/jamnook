import { BsTrashFill } from 'react-icons/bs'
import { getColor } from '../data/colors'

// Widget for a text note. Click to open it, or use the trash button to delete it.
export default function NoteCard({ note, onOpen, onDelete }) {
  const c = getColor(note.color)
  const preview = note.body.length > 130 ? note.body.slice(0, 130) + '..........' : note.body

  return (
    <div role="button" tabIndex={0} onClick={onOpen} onKeyDown={(e) => e.key === 'Enter' && onOpen()}
      className="relative min-h-60 w-44 cursor-pointer rounded-xl p-4 text-left text-[15px] shadow-lg"
      style={{ background: c.bg, color: c.text }}>
      <button onClick={(e) => { e.stopPropagation(); onDelete() }} aria-label="Delete note"
        className="absolute right-2 top-2 rounded p-1 opacity-60 hover:opacity-100"><BsTrashFill /></button>
      <p className="mb-3 pr-6 font-semibold">{note.title}</p>
      <p className="whitespace-pre-line">{preview || 'Empty note'}</p>
    </div>
  )
}
