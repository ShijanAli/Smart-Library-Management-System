import { useEffect, useRef, useState } from 'react'

// Keeps a control smooth while the user types or drags, and saves the value only after a
// short pause. Used for filters that live in the URL, which should not change on every key.
//   const [text, setText] = useDraft(filters.query, (v) => setFilter('query', v))
// `value` must be a string.
export function useDraft(value, onSave, delay = 200) {
  const [draft, setDraft] = useState(value)
  const [seen, setSeen] = useState(value)
  const [saved, setSaved] = useState(value)
  const timer = useRef(null)
  const latestSave = useRef(onSave)

  useEffect(() => {
    latestSave.current = onSave
  })
  useEffect(() => () => clearTimeout(timer.current), [])

  // The value changed somewhere else ("Clear all", the Back button), so show the new one.
  if (value !== seen) {
    setSeen(value)
    if (value !== saved) {
      setSaved(value)
      setDraft(value)
    }
  }

  const change = (next) => {
    setDraft(next)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setSaved(next)
      latestSave.current(next)
    }, delay)
  }

  return [draft, change]
}
