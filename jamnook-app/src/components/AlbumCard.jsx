import { useState } from 'react'

// One album: picture + name. If the picture file is missing, a color box is shown.
export default function AlbumCard({ name, image, fallback, active, onSelect }) {
  const [broken, setBroken] = useState(false)

  return (
    <button onClick={onSelect} className="mx-auto mb-4 block w-48 text-center">
      <div className={`aspect-[1/1.05] w-full overflow-hidden shadow-md ${active ? 'ring-4 ring-purple-400' : ''}`}
        style={broken ? { background: fallback } : undefined}>
        {!broken && <img src={image} alt="" onError={() => setBroken(true)} className="h-full w-full object-cover" />}
      </div>
      <span className="mt-1 block font-sans text-xs font-bold">{name}</span>
    </button>
  )
}
