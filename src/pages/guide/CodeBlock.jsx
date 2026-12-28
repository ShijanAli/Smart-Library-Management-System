import { CopyButton } from '@/components/ui'

// Terminal-style box: one line per command, plus a Copy button for all of them.
export default function CodeBlock({ commands }) {
  return (
    <div className="bg-ink shadow-lift my-3 overflow-hidden rounded-xl">
      <div className="flex items-center gap-3 border-b border-white/10 bg-black/20 px-3 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="bg-danger size-2.5 rounded-full" />
          <i className="bg-gold size-2.5 rounded-full" />
          <i className="bg-success size-2.5 rounded-full" />
        </span>
        <span className="flex-1 text-xs font-bold tracking-widest text-white/45 uppercase">
          Terminal
        </span>
        <CopyButton text={commands.join('\n')} dark />
      </div>
      <pre className="text-tint overflow-x-auto px-4 py-3.5 font-mono text-sm leading-7">
        {commands.map((command) => (
          <span key={command} className="block whitespace-pre">
            <span className="text-gold select-none" aria-hidden="true">
              ${' '}
            </span>
            {command}
          </span>
        ))}
      </pre>
    </div>
  )
}
