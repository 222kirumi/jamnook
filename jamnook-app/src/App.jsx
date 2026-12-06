import { useEffect, useState } from 'react'
import { BsBrushFill } from 'react-icons/bs'
import Splash from './components/Splash'
import Sidebar from './components/Sidebar'
import NewMenu from './components/NewMenu'
import Home from './components/Home'
import NoteCard from './components/NoteCard'
import ListCard from './components/ListCard'
import NoteEditor from './components/NoteEditor'
import ListEditor from './components/ListEditor'
import MusicBar from './components/MusicBar'
import Vinyl from './components/Vinyl'
import AppearancePicker from './components/AppearancePicker'
import { tracks, TRACK_SECONDS } from './data/tracks'
import { themes } from './data/themes'
import { colors } from './data/colors'
import { INITIAL_NOTES } from './data/initial'
import usePersistentState from './hooks/usePersistentState'

export default function App() {
  // ---- All shared state lives here and is passed down as props (lifting state up) ----
  const [showSplash, setShowSplash] = useState(true)
  // These three are SAVED in the browser, so they are still there when you come back
  const [notes, setNotes] = usePersistentState('jamnook-notes', INITIAL_NOTES) // every note and list on the board
  const [made, setMade] = usePersistentState('jamnook-made', INITIAL_NOTES.length) // how many were ever made (picks the next color)
  const [openId, setOpenId] = useState(null)          // which note is open full screen (null = the board)
  const [menuOpen, setMenuOpen] = useState(false)     // the "new note / new list" menu
  const [musicOpen, setMusicOpen] = useState(false)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [themeId, setThemeId] = usePersistentState('jamnook-theme', 'default')
  // Only the last chosen song is remembered; music always starts paused
  const [player, setPlayer] = useState(() => {
    const saved = Number(localStorage.getItem('jamnook-track'))
    return { current: saved >= 0 && saved < tracks.length ? saved : 0, playing: false, elapsed: 0 }
  })

  const theme = themes.find((t) => t.id === themeId) || themes[0]
  const openNote = notes.find((n) => n.id === openId)
  const editing = Boolean(openNote)

  useEffect(() => {
    localStorage.setItem('jamnook-track', String(player.current))
  }, [player.current])

  // Every second while playing: move the progress bar, and go to the next song at the end
  useEffect(() => {
    if (!player.playing) return
    const id = setInterval(() => {
      setPlayer((p) =>
        p.elapsed + 1 >= TRACK_SECONDS
          ? { ...p, current: (p.current + 1) % tracks.length, elapsed: 0 }
          : { ...p, elapsed: p.elapsed + 1 }
      )
    }, 1000)
    return () => clearInterval(id)
  }, [player.playing])

  // ---- Music handlers ----
  const selectTrack = (i) => setPlayer({ current: i, playing: true, elapsed: 0 })
  const changeTrack = (step) =>
    setPlayer((p) => ({ current: (p.current + step + tracks.length) % tracks.length, playing: true, elapsed: 0 }))
  const startPlay = () => setPlayer((p) => ({ ...p, playing: true }))
  const togglePlay = () => setPlayer((p) => ({ ...p, playing: !p.playing }))

  // ---- Note handlers ----
  // Make a new note ('note') or to-do list ('list') in the next color and add its widget to the board
  function createNote(type) {
    const color = colors[made % colors.length].id
    const fresh = type === 'note'
      ? { id: Date.now(), type, color, title: 'New note', body: '', font: 'Halant, serif' }
      : { id: Date.now(), type, color, title: 'New to-do list', items: [] }
    setNotes((ns) => [...ns, fresh])
    setMade((m) => m + 1)
    setOpenId(null)
    setMenuOpen(false)
  }

  const updateNote = (id, changes) =>
    setNotes((ns) => ns.map((n) => (n.id === id ? { ...n, ...changes } : n)))

  function deleteNote(id) {
    if (!window.confirm('Delete this note?')) return
    setNotes((ns) => ns.filter((n) => n.id !== id))
    setOpenId(null)
  }

  // ---- To-do list item handlers ----
  const changeItems = (id, fn) =>
    setNotes((ns) => ns.map((n) => (n.id === id ? { ...n, items: fn(n.items) } : n)))
  const toggleItem = (id, itemId) =>
    changeItems(id, (items) => items.map((it) => (it.id === itemId ? { ...it, done: !it.done } : it)))
  const addItem = (id, text) =>
    changeItems(id, (items) => [...items, { id: Date.now(), text, done: false }])
  const removeItem = (id, itemId) => changeItems(id, (items) => items.filter((it) => it.id !== itemId))

  return (
    <div className={`relative h-screen w-screen overflow-hidden text-slate-800 ${theme.bg}`}>
      {showSplash && <Splash onDone={() => setShowSplash(false)} />}

      <Sidebar dark={theme.dark} menuOpen={menuOpen} onHome={() => setOpenId(null)}
        onNew={() => setMenuOpen(!menuOpen)} onMusic={() => setMusicOpen(true)} />

      {menuOpen && <NewMenu dark={theme.dark} onNote={() => createNote('note')} onList={() => createNote('list')} onClose={() => setMenuOpen(false)} />}

      <main className="ml-14 h-full overflow-auto">
        {openNote?.type === 'note' && (
          <NoteEditor note={openNote} onChange={(changes) => updateNote(openNote.id, changes)}
            onDelete={() => deleteNote(openNote.id)} onBack={() => setOpenId(null)} />
        )}
        {openNote?.type === 'list' && (
          <ListEditor note={openNote} onChange={(changes) => updateNote(openNote.id, changes)}
            onToggle={(itemId) => toggleItem(openNote.id, itemId)} onAdd={(text) => addItem(openNote.id, text)}
            onRemove={(itemId) => removeItem(openNote.id, itemId)}
            onDelete={() => deleteNote(openNote.id)} onBack={() => setOpenId(null)} />
        )}

        {/* The board: one widget per note, drawn with .map() */}
        {!editing && notes.length === 0 && <Home />}
        {!editing && notes.length > 0 && (
          <div className="flex flex-wrap content-start gap-4 p-4">
            {notes.map((n) =>
              n.type === 'note' ? (
                <NoteCard key={n.id} note={n} onOpen={() => setOpenId(n.id)} onDelete={() => deleteNote(n.id)} />
              ) : (
                <ListCard key={n.id} note={n} onToggle={(itemId) => toggleItem(n.id, itemId)}
                  onOpen={() => setOpenId(n.id)} onDelete={() => deleteNote(n.id)} />
              )
            )}
          </div>
        )}
      </main>

      {!editing && (
        <button onClick={() => setPickerOpen(true)} aria-label="Change appearance"
          className="fixed bottom-5 right-5 z-20 grid h-12 w-12 place-items-center rounded-2xl bg-gray-100 text-2xl text-gray-500 shadow-lg">
          <BsBrushFill />
        </button>
      )}

      {/* The record only shows while music is playing */}
      {player.playing && <Vinyl track={tracks[player.current]} corner={editing} onClick={() => setMusicOpen(true)} />}

      <MusicBar open={musicOpen} dark={theme.dark} tracks={tracks} player={player}
        onSelect={selectTrack} onPlay={startPlay} onTogglePlay={togglePlay}
        onPrev={() => changeTrack(-1)} onNext={() => changeTrack(1)}
        onClose={() => setMusicOpen(false)} onCreateNote={() => { createNote('note'); setMusicOpen(false) }} />

      {pickerOpen && (
        <AppearancePicker themes={themes} themeId={themeId}
          onSelect={(id) => { setThemeId(id); setPickerOpen(false) }} onClose={() => setPickerOpen(false)} />
      )}
    </div>
  )
}
