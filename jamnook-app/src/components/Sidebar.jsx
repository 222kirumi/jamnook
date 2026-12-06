import { BsStickyFill, BsMusicNoteBeamed } from 'react-icons/bs'

// The thin icon bar on the left. The note button opens the "new note / new list" menu.
export default function Sidebar({ dark, menuOpen, onHome, onNew, onMusic }) {
  const base = 'grid h-9 w-9 place-items-center rounded-xl text-lg shadow-md '
  const look = dark ? 'bg-[#3a3454] text-[#d8d2f0]' : 'bg-gray-100 text-gray-500'

  return (
    <nav className={`fixed inset-y-0 left-0 z-30 flex w-14 flex-col items-center gap-3 pt-3 shadow-lg ${dark ? 'bg-[#26213a]' : 'bg-[#f7f9f8]'}`}>
      <button onClick={onHome} aria-label="Home">
        <img src="/images/logo.png" alt="JamNook" className="h-8 w-8 rounded-full" />
      </button>
      <button onClick={onNew} aria-label="Add a note or list" aria-expanded={menuOpen}
        className={base + look + (menuOpen ? ' ring-2 ring-purple-400' : '')}>
        <BsStickyFill />
      </button>
      <button onClick={onMusic} aria-label="Music" className={base + look}>
        <BsMusicNoteBeamed />
      </button>
    </nav>
  )
}
