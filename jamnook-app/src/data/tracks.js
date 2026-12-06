// Length of every song for the progress bar, in seconds (180 = 3:00)
export const TRACK_SECONDS = 180

// The 6 albums in the music bar. Put your pictures in public/images/.
// "fallback" is the color shown when the picture file is missing.
export const tracks = [
  { id: 1, name: 'Lofi Beat #1', image: '/images/lofi1.png', fallback: 'linear-gradient(135deg,#ffb347,#2a1a10)' },
  { id: 2, name: 'Lofi Beat #2', image: '/images/lofi2.jpg', fallback: 'linear-gradient(135deg,#ff8fc8,#0d1a3a)' },
  { id: 3, name: 'Lofi Beat #3', image: '/images/lofi3.jpg', fallback: 'linear-gradient(160deg,#4a1fff,#12007a)' },
  { id: 4, name: 'Raining', image: '/images/raining.jpg', fallback: 'linear-gradient(160deg,#6f8fa8,#2b3f55)' },
  { id: 5, name: 'White Noise', image: '/images/whitenoise.jpg', fallback: 'linear-gradient(160deg,#e8e8f0,#9a9ab0)' },
  { id: 6, name: 'Brown Noise', image: '/images/brownnoise.jpg', fallback: 'linear-gradient(160deg,#8a5a3c,#3b2415)' },
]
