import { colors } from '../data/colors'

// Row of color circles. Click one to change the note color.
export default function ColorPicker({ value, onChange }) {
  return (
    <div className="flex items-center gap-2" role="group" aria-label="Note color">
      {colors.map((c) => (
        <button key={c.id} onClick={() => onChange(c.id)} aria-label={c.name} title={c.name}
          className={`h-6 w-6 rounded-full border-2 ${value === c.id ? 'ring-2 ring-black/50 ring-offset-1' : ''}`}
          style={{ background: c.bg, borderColor: c.border }} />
      ))}
    </div>
  )
}
