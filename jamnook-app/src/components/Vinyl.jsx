// The spinning record. Click it to open the music bar.
export default function Vinyl({ track, corner, onClick }) {
  const position = corner ? '-bottom-10 -right-10' : 'bottom-4 left-20'

  return (
    <button onClick={onClick} aria-label="Open music bar"
      className={`fixed z-20 grid h-36 w-36 animate-[spin_8s_linear_infinite] place-items-center rounded-full shadow-xl ${position}`}
      style={{ background: 'repeating-radial-gradient(circle,#0b0b0b 0 3px,#1c1c1c 3px 5px)' }}>
      <span className="h-[42%] w-[42%] overflow-hidden rounded-full" style={{ background: track.fallback }}>
        <img src={track.image} alt="" className="h-full w-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none' }} />
      </span>
    </button>
  )
}
