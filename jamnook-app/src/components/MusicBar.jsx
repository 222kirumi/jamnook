import { BsStickyFill, BsMusicNoteBeamed, BsCaretLeftFill, BsSkipStartFill, BsSkipEndFill, BsPlayFill, BsPauseFill } from 'react-icons/bs'
import AlbumCard from './AlbumCard'
import { TRACK_SECONDS } from '../data/tracks'

const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

export default function MusicBar({ open, dark, tracks, player, onSelect, onPlay, onTogglePlay, onPrev, onNext, onClose, onCreateNote }) {
  const pill = `mb-4 flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left text-xl shadow-lg ${dark ? 'bg-[#3a3454] text-[#ece8ff]' : 'bg-[#efeae7] text-[#3b3850]'}`
  const icon = dark ? 'text-[#b9b2d6]' : 'text-gray-500'
  const percent = Math.min(100, (player.elapsed / TRACK_SECONDS) * 100)

  return (
    <aside style={{ fontFamily: 'Halant, serif' }}
      className={`fixed inset-y-0 left-0 z-40 flex w-72 max-w-[85vw] flex-col px-4 pt-3 shadow-2xl transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full'} ${dark ? 'bg-[#26213a] text-[#ece8ff]' : 'bg-[#f3f0ff] text-[#3b3850]'}`}>

      <div className="mb-3 flex items-center justify-between">
        <img src="/images/logo.png" alt="JamNook" className="h-10 w-10 rounded-full" />
        <button onClick={onClose} aria-label="Close music bar" className={`text-4xl ${icon}`}><BsCaretLeftFill /></button>
      </div>

      <button onClick={onCreateNote} className={pill}><BsStickyFill className={`text-4xl ${icon}`} />Create a Note</button>
      <button onClick={onPlay} className={pill}><BsMusicNoteBeamed className={`text-4xl ${icon}`} />Play Music</button>

      <div className={`mx-auto flex w-[70%] justify-around text-3xl ${icon}`}>
        <button onClick={onPrev} aria-label="Previous"><BsSkipStartFill /></button>
        <button onClick={onTogglePlay} aria-label="Play or pause">{player.playing ? <BsPauseFill /> : <BsPlayFill />}</button>
        <button onClick={onNext} aria-label="Next"><BsSkipEndFill /></button>
      </div>

      {/* Song progress bar */}
      <div className="mx-auto mt-1 h-1.5 w-4/5 overflow-hidden rounded bg-gray-400/30">
        <div className="h-full bg-purple-500 transition-all" style={{ width: `${percent}%` }} />
      </div>
      <div className={`mx-auto mb-4 mt-1 flex w-4/5 justify-between font-sans text-[11px] ${icon}`}>
        <span>{fmt(player.elapsed)}</span><span>{fmt(TRACK_SECONDS)}</span>
      </div>

      {/* Scrollable album list, one AlbumCard per track */}
      <div className="flex-1 overflow-y-auto pb-4">
        {tracks.map((t, i) => (
          <AlbumCard key={t.id} name={t.name} image={t.image} fallback={t.fallback}
            active={player.playing && i === player.current} onSelect={() => onSelect(i)} />
        ))}
      </div>
    </aside>
  )
}
