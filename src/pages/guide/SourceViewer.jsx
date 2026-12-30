import { Suspense, use } from 'react'
import { CopyButton } from '@/components/ui'
import { loadSource } from './sources'

function Code({ path }) {
  const code = use(loadSource(path))
  return (
    <pre className="text-tint max-h-[28rem] overflow-auto px-4 py-3.5 font-mono text-[0.8rem] leading-6">
      {code}
    </pre>
  )
}

// Dark code box for one file: path on top, Copy buttons, the full source below.
export default function SourceViewer({ path }) {
  return (
    <div className="bg-ink shadow-lift overflow-hidden rounded-xl">
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-black/20 px-3 py-2">
        <code className="text-gold min-w-0 flex-1 text-xs font-semibold break-all">
          {path}
        </code>
        <CopyButton text={path} label="Copy path" dark />
        <Suspense fallback={null}>
          <CopyFile path={path} />
        </Suspense>
      </div>
      <Suspense
        fallback={<p className="px-4 py-6 text-sm text-white/60">Loading code...</p>}
      >
        <Code path={path} />
      </Suspense>
    </div>
  )
}

function CopyFile({ path }) {
  return <CopyButton text={use(loadSource(path))} label="Copy code" dark />
}
