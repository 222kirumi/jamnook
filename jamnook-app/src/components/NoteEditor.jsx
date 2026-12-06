import { useState } from 'react'
import { BsFonts, BsCaretLeftFill, BsTrashFill } from 'react-icons/bs'
import { fonts } from '../data/fonts'
import { getColor } from '../data/colors'
import ColorPicker from './ColorPicker'

// Full-screen text note: title, body, font, color and delete
export default function NoteEditor({ note, onChange, onDelete, onBack }) {
  const [fontOpen, setFontOpen] = useState(false)
  const c = getColor(note.color)

  return (
    <div className="flex h-full p-2">
      <section className="flex min-w-0 flex-1 flex-col rounded-2xl border p-4 shadow-xl"
        style={{ background: c.bg, borderColor: c.border, color: c.text, fontFamily: note.font }}>
        <div className="flex items-center gap-2 border-b" style={{ borderColor: c.border }}>
          <input value={note.title} onChange={(e) => onChange({ title: e.target.value })} aria-label="Note title"
            className="min-w-0 flex-1 bg-transparent py-2 text-lg outline-none" />
          <button onClick={() => setFontOpen(!fontOpen)} aria-label="Font styles"
            className="rounded border border-black/10 bg-white/50 px-2 py-1 text-xl"><BsFonts /></button>
          <button onClick={onBack} aria-label="Back to the board"><BsCaretLeftFill /></button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 py-2">
          <ColorPicker value={note.color} onChange={(color) => onChange({ color })} />
          <button onClick={onDelete} className="flex items-center gap-1 rounded-full bg-white/50 px-3 py-1 text-sm">
            <BsTrashFill /> Delete
          </button>
        </div>

        <textarea value={note.body} onChange={(e) => onChange({ body: e.target.value })} aria-label="Note text"
          placeholder="Start typing..." className="flex-1 resize-none bg-transparent py-1 text-base leading-7 outline-none md:text-lg" />
      </section>

      {fontOpen && (
        <aside className="flex w-32 shrink-0 flex-col bg-[#f3f0ff] text-slate-800 md:w-36">
          <h2 className="bg-[#d6e6fb] p-2 text-center" style={{ fontFamily: '"Times New Roman", serif' }}>Font Styles</h2>
          <ul className="flex flex-1 flex-col gap-4 p-3">
            {fonts.map((f) => (
              <li key={f.name}>
                <button onClick={() => onChange({ font: f.family })} style={{ fontFamily: f.family }}
                  className={`w-full rounded py-2 text-sm shadow ${note.font === f.family ? 'bg-indigo-200' : 'bg-gray-200'}`}>
                  {f.name}
                </button>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  )
}
