import { useState } from 'react'
import { Card } from '@/components/ui'
import { MEMBER_CODE } from '@/data/guide'
import { cn } from '@/utils/cn'
import CodeBlock from './CodeBlock'
import SourceViewer from './SourceViewer'

// 'src/pages/about/AboutPage.jsx' -> { folder: 'src/pages/about', file: 'AboutPage.jsx' }
const splitPath = (path) => {
  const cut = path.lastIndexOf('/')
  return { folder: path.slice(0, cut), file: path.slice(cut + 1) }
}

const TIP = 'border-gold bg-gold/10 rounded-lg border-l-4 px-4 py-2.5'

// "Your page code": one tab per member. Copy each file, paste it into your project, push.
export default function MemberCode() {
  const [activeId, setActiveId] = useState(MEMBER_CODE[0].memberId)
  const member = MEMBER_CODE.find((item) => item.memberId === activeId)
  const sharedFiles = [...new Set(member.pages.flatMap((page) => page.shared ?? []))]

  return (
    <div>
      <div role="tablist" aria-label="Team members" className="flex flex-wrap gap-2">
        {MEMBER_CODE.map((item) => (
          <button
            key={item.memberId}
            type="button"
            role="tab"
            id={`tab-${item.memberId}`}
            aria-selected={item.memberId === activeId}
            aria-controls="member-panel"
            onClick={() => setActiveId(item.memberId)}
            className={cn(
              'rounded-xl border px-4 py-2 text-sm font-semibold transition-colors',
              item.memberId === activeId
                ? 'bg-brand border-brand shadow-card text-white'
                : 'border-line text-ink hover:border-brand bg-white',
            )}
          >
            {item.name.split(' ')[0]}
          </button>
        ))}
      </div>

      <Card
        id="member-panel"
        role="tabpanel"
        aria-labelledby={`tab-${member.memberId}`}
        className="mt-4 space-y-5"
      >
        <div>
          <h3 className="text-xl font-bold">{member.name}</h3>
          <p className="text-muted mt-1">
            Your branch:{' '}
            <code className="bg-tint text-brand rounded px-1.5 py-0.5">
              {member.branch}
            </code>{' '}
            · Your pages: <b>{member.pages.map((page) => page.label).join(', ')}</b>
          </p>
        </div>

        <div>
          <h4 className="mb-2 font-semibold">1. Where each page goes</h4>
          <div className="border-line overflow-x-auto rounded-xl border">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead className="bg-tint text-brand">
                <tr>
                  <th className="px-3 py-2">Page</th>
                  <th className="px-3 py-2">Folder</th>
                  <th className="px-3 py-2">File to open</th>
                  <th className="px-3 py-2">See it at</th>
                </tr>
              </thead>
              <tbody className="divide-line divide-y">
                {member.pages.map((page) => {
                  const { folder, file } = splitPath(page.path)
                  return (
                    <tr key={page.path}>
                      <td className="px-3 py-2 font-semibold">{page.label}</td>
                      <td className="px-3 py-2">
                        <code className="text-brand">{folder}/</code>
                      </td>
                      <td className="px-3 py-2">
                        <code className="text-brand font-semibold">{file}</code>
                      </td>
                      <td className="px-3 py-2">
                        <code>localhost:5173{page.route}</code>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="text-muted mt-2 text-sm">
            These files already exist in the project (they show a "not built yet" box).
            You do not create new files. You replace what is inside them.
          </p>
        </div>

        <div>
          <h4 className="mb-2 font-semibold">2. How to paste (do this for every page)</h4>
          <ol className="text-muted list-decimal space-y-1.5 pl-5">
            <li>
              Finish Steps 1 to 4 above, then open the project in VS Code:{' '}
              <code className="bg-tint text-brand rounded px-1.5 py-0.5">code .</code>
            </li>
            <li>
              In the left Explorer open <b>src</b>, then <b>pages</b>, then the page
              folder from the table, then the file. (Or press <b>Ctrl + P</b> and type the
              file name.)
            </li>
            <li>
              Come back to this page and press <b>Copy code</b> under that page.
            </li>
            <li>
              Click inside the VS Code file, press <b>Ctrl + A</b> (select all), then{' '}
              <b>Ctrl + V</b> (paste). The old text is replaced. Press <b>Ctrl + S</b> to
              save.
            </li>
            <li>
              Run{' '}
              <code className="bg-tint text-brand rounded px-1.5 py-0.5">
                npm run dev
              </code>
              , open the address from the table and check that the page looks right.
            </li>
            <li>
              Repeat for your next page. When all pages are done, go to step 3 below.
            </li>
          </ol>
        </div>

        {sharedFiles.length > 0 && (
          <p className={TIP}>
            <b>Note:</b> your pages also use shared files that are already in <b>stage</b>
            : {sharedFiles.join(', ')}. Do not change them.
          </p>
        )}

        {member.pages.map((page) => (
          <section key={page.path}>
            <h4 className="mb-2 font-semibold">{page.label} page code</h4>
            <SourceViewer path={page.path} />
          </section>
        ))}

        <div>
          <h4 className="font-semibold">3. Push your pages</h4>
          <CodeBlock
            commands={[
              'npm run format',
              'npm run check',
              'git add .',
              `git commit -m "${member.commitMessage}"`,
              `git push origin ${member.branch}`,
            ]}
          />
          <p className="text-muted text-sm">Then open a Pull Request (Step 6).</p>
        </div>
      </Card>
    </div>
  )
}
