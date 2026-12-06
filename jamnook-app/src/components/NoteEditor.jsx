import { useState } from 'react'
import { BsFonts, BsCaretLeftFill, BsTrashFill, BsTypeBold, BsTypeItalic, BsTypeUnderline } from 'react-icons/bs'
import { fonts } from '../data/fonts'
import { getColor } from '../data/colors'
import ColorPicker from './ColorPicker'

// CUSTOMIZE: text size limits and how much one click of A- / A+ changes it (in px)
const MIN_SIZE = 12
const MAX_SIZE = 48
const STEP = 2
const DEFAULT_SIZE = 18

// Full-screen text note: title, body, font, bold / italic / underline, size, color and delete
export default function NoteEditor({ note, onChange, onDelete, onBack }) {
  const [fontOpen, setFontOpen] = useState(false)
  const c = getColor(note.color)

  // Older notes may not have these yet, so use a default
  const bold = note.bold ?? false
  const italic = note.italic ?? false
  const underline = note.underline ?? false
  const size = note.size ?? DEFAULT_SIZE

  const tool = (on) => `grid h-8 w-8 place-items-center rounded border border-black/10 text-lg ${on ? 'bg-black/25' : 'bg-white/50'}`
  const sizeBtn = 'h-8 rounded border border-black/10 bg-white/50 px-2 text-sm'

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

        {/* Toolbar: color, bold / italic / underline, text size, delete */}
        <div className="flex flex-wrap items-center gap-3 py-2">
          <ColorPicker value={note.color} onChange={(color) => onChange({ color })} />

          <div className="flex items-center gap-1" role="group" aria-label="Text style">
            <button onClick={() => onChange({ bold: !bold })} aria-pressed={bold} aria-label="Bold" className={tool(bold)}><BsTypeBold /></button>
            <button onClick={() => onChange({ italic: !italic })} aria-pressed={italic} aria-label="Italic" className={tool(italic)}><BsTypeItalic /></button>
            <button onClick={() => onChange({ underline: !underline })} aria-pressed={underline} aria-label="Underline" className={tool(underline)}><BsTypeUnderline /></button>
          </div>

          <div className="flex items-center gap-1" role="group" aria-label="Text size">
            <button onClick={() => onChange({ size: Math.max(MIN_SIZE, size - STEP) })} aria-label="Smaller text" className={sizeBtn}>A&minus;</button>
            <span className="w-12 text-center text-sm">{size}px</span>
            <button onClick={() => onChange({ size: Math.min(MAX_SIZE, size + STEP) })} aria-label="Bigger text" className={sizeBtn}>A+</button>
          </div>

          <button onClick={onDelete} className="ml-auto flex items-center gap-1 rounded-full bg-white/50 px-3 py-1 text-sm">
            <BsTrashFill /> Delete
          </button>
        </div>

        <textarea value={note.body} onChange={(e) => onChange({ body: e.target.value })} aria-label="Note text"
          placeholder="Start typing..." className="flex-1 resize-none bg-transparent py-1 outline-none"
          style={{
            fontSize: size,
            lineHeight: 1.7,
            fontWeight: bold ? 700 : 400,
            fontStyle: italic ? 'italic' : 'normal',
            textDecoration: underline ? 'underline' : 'none',
          }} />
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
