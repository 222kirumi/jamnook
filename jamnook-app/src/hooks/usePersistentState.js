import { useEffect, useState } from 'react'

// Works like useState, but the value is also saved in the browser (localStorage),
// so it is still there after you close the tab or the browser and come back.
export default function usePersistentState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved !== null ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue // storage blocked or the saved text is broken
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage full or blocked: the app still works, it just can't save
    }
  }, [key, value])

  return [value, setValue]
}
