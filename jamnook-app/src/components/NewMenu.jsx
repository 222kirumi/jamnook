import { BsStickyFill, BsListCheck } from 'react-icons/bs'

// Small pop-up next to the sidebar: choose what to create
export default function NewMenu({ dark, onNote, onList, onClose }) {
  const item = `flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left ${dark ? 'hover:bg-white/10' : 'hover:bg-black/5'}`

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div role="menu" className={`fixed left-16 top-16 z-50 w-52 rounded-2xl p-2 shadow-2xl ${dark ? 'bg-[#26213a] text-[#ece8ff]' : 'bg-white text-slate-800'}`}>
        <button role="menuitem" onClick={onNote} className={item}><BsStickyFill className="text-xl" /> New note</button>
        <button role="menuitem" onClick={onList} className={item}><BsListCheck className="text-xl" /> New to-do list</button>
      </div>
    </>
  )
}
