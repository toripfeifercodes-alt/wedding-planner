import { useState, useRef } from 'react'

const CORRECT_PIN = '1234'

export default function PinLock({ children }) {
  const [unlocked, setUnlocked] = useState(false)
  const [digits, setDigits] = useState(['', '', '', ''])
  const [error, setError] = useState(false)
  const refs = [useRef(), useRef(), useRef(), useRef()]

  const handleDigit = (i, val) => {
    if (!/^\d?$/.test(val)) return
    const next = [...digits]
    next[i] = val
    setDigits(next)
    setError(false)
    if (val && i < 3) refs[i + 1].current?.focus()
    if (next.every(d => d !== '') && next.join('') !== CORRECT_PIN) {
      setTimeout(() => { setDigits(['', '', '', '']); setError(true); refs[0].current?.focus() }, 300)
    }
    if (next.join('') === CORRECT_PIN) {
      setUnlocked(true)
    }
  }

  const handleKey = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) {
      refs[i - 1].current?.focus()
    }
  }

  if (unlocked) {
    return (
      <div>
        <div className="pin-unlocked-bar">
          <span>🔓 Secret section unlocked</span>
          <button className="btn btn-sm btn-ghost" onClick={() => { setUnlocked(false); setDigits(['','','','']) }}>Lock</button>
        </div>
        {children}
      </div>
    )
  }

  return (
    <div className="pin-wrap">
      <div className="pin-icon">🔒</div>
      <div className="pin-title">Groom's Secret Section</div>
      <div className="pin-hint">This section is locked to protect the bride's surprise.<br />Enter the PIN to reveal proposal details.</div>
      <div className="pin-inputs">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={refs[i]}
            type="password"
            inputMode="numeric"
            maxLength={1}
            value={d}
            onChange={e => handleDigit(i, e.target.value)}
            onKeyDown={e => handleKey(i, e)}
            autoComplete="off"
          />
        ))}
      </div>
      {error && <div className="pin-error">Incorrect PIN. Try again.</div>}
    </div>
  )
}
