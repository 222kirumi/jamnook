// Pop-up with the four appearances
export default function AppearancePicker({ themes, themeId, onSelect, onClose }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" onClick={onClose}>
      <div className="w-full max-w-xl rounded-2xl bg-white/90 p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Appearance</h2>
          <button onClick={onClose} aria-label="Close" className="text-2xl leading-none">&times;</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {themes.map((t) => (
            <button key={t.id} onClick={() => onSelect(t.id)} className="text-center text-lg italic" style={{ fontFamily: 'Lora, serif' }}>
              <div className={`mb-1 grid aspect-[16/10] place-items-center rounded shadow ${t.bg} ${t.id === themeId ? 'ring-4 ring-purple-400' : ''}`}>
                <span className="bg-white/30 px-5 py-2 text-[8px] not-italic">JamNook</span>
              </div>
              {t.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
