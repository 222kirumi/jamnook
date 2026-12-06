// Shown when the board has no notes
export default function Home() {
  return (
    <div className="grid h-full place-items-center">
      <div className="w-[min(24rem,80%)] rounded-xl bg-white/30 px-4 py-10 text-center backdrop-blur-sm">
        <p className="text-2xl italic" style={{ fontFamily: 'Lora, serif' }}>JamNook</p>
        <p className="mt-3 text-sm text-slate-700">Press the note button on the left to add a note or a to-do list.</p>
      </div>
    </div>
  )
}
