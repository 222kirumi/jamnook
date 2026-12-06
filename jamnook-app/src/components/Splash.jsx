import { useEffect, useState } from 'react'

// Opening animation: white dot -> black screen -> logo grows -> JamNook wordmark
export default function Splash({ onDone }) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 300),
      setTimeout(() => setStep(2), 1800),
      setTimeout(onDone, 4200),
    ]
    return () => timers.forEach(clearTimeout)
  }, [onDone])

  const logoSize = step === 0 ? 'h-2 w-2' : step === 1 ? 'h-28 w-28' : 'mr-4 h-20 w-20'

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center transition-colors duration-700 ${step === 0 ? 'bg-white' : 'bg-black'}`}>
      <img src="/images/logo.png" alt="" className={`rounded-full transition-all duration-1000 ${logoSize}`} />
      <img src="/images/wordmark.png" alt="JamNook"
        className={`h-14 w-auto transition-all duration-1000 ${step === 2 ? 'max-w-xs opacity-100' : 'max-w-0 opacity-0'}`} />
      <button onClick={onDone} className="absolute bottom-4 right-4 text-sm text-gray-400">Skip</button>
    </div>
  )
}
