import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '@/utils/cn'

// Fallback for pages opened without HTTPS, where navigator.clipboard is missing.
function fallbackCopy(text) {
  const area = document.createElement('textarea')
  area.value = text
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  area.remove()
  return ok
}

export default function CopyButton({ text, label = 'Copy', dark = false, className }) {
  const [status, setStatus] = useState('idle') // idle | copied | failed

  useEffect(() => {
    if (status === 'idle') return
    const timer = setTimeout(() => setStatus('idle'), 1600)
    return () => clearTimeout(timer)
  }, [status])

  const handleCopy = async () => {
    let ok
    try {
      await navigator.clipboard.writeText(text)
      ok = true
    } catch {
      ok = fallbackCopy(text)
    }
    setStatus(ok ? 'copied' : 'failed')
  }

  const Icon = status === 'copied' ? Check : Copy

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-semibold transition-colors',
        dark
          ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
          : 'border-line bg-tint text-brand hover:bg-line',
        status === 'copied' && 'border-success bg-success hover:bg-success text-white',
        className,
      )}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {status === 'idle' && label}
      {status === 'copied' && 'Copied!'}
      {status === 'failed' && 'Copy failed'}
    </button>
  )
}
