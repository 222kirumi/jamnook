// The note colors. Each new note gets the next color in this list.
// To add a color, copy one line. bg = note color, border = outline, text = text color.
export const colors = [
  { id: 'yellow', name: 'Yellow', bg: '#fce572', border: '#8a7418', text: '#2f2a12' },
  { id: 'blue', name: 'Blue', bg: '#b5e0fb', border: '#4f86ab', text: '#1e3447' },
  { id: 'pink', name: 'Pink', bg: '#ffc2dc', border: '#b8587f', text: '#4a1a30' },
  { id: 'green', name: 'Green', bg: '#bff0c8', border: '#4f9a62', text: '#173d22' },
  { id: 'purple', name: 'Purple', bg: '#d9c9ff', border: '#7c5cc4', text: '#2a1a55' },
  { id: 'orange', name: 'Orange', bg: '#ffd3a6', border: '#c07a2b', text: '#4a2a0a' },
]

export const getColor = (id) => colors.find((c) => c.id === id) || colors[0]
