import { Accordion, Card, Container, PageHeader, SectionHeader } from '@/components/ui'
import {
  AFTER_PR,
  CHEAT_SHEET,
  DO_RULES,
  DONT_RULES,
  GIT_IDENTITY_COMMANDS,
  PROBLEMS,
  SETUP_ITEMS,
  STEPS,
  TEAM_LEAD,
} from '@/data/guide'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { cn } from '@/utils/cn'
import CodeBlock from './CodeBlock'
import CopyButton from './CopyButton'
import MemberCode from './MemberCode'

const TIP = 'border-gold bg-gold/10 rounded-lg border-l-4 px-4 py-2.5'

function StepBlock({ block }) {
  if (block.commands) return <CodeBlock commands={block.commands} />
  if (block.tip)
    return (
      <p className={cn(TIP, 'my-2')}>
        <b>Tip:</b> {block.tip}
      </p>
    )
  if (block.list)
    return (
      <ol className="text-muted mt-2 list-decimal space-y-1.5 pl-5">
        {block.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ol>
    )
  return <p className="text-muted my-2">{block.text}</p>
}

function RuleList({ title, rules, bad = false }) {
  return (
    <Card className={cn('border-t-4', bad ? 'border-t-danger' : 'border-t-success')}>
      <h3
        className={cn(
          'mb-3 text-sm font-bold tracking-wider uppercase',
          bad ? 'text-danger' : 'text-success',
        )}
      >
        {title}
      </h3>
      <ul className="list-disc space-y-2 pl-5">
        {rules.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>
    </Card>
  )
}

export default function GuidePage() {
  useDocumentTitle('Git Workflow Guide')

  return (
    <>
      <PageHeader
        title="Git Workflow Guide"
        description="Six steps to get your page from your computer into the Smart Library project."
        breadcrumbs={[{ label: 'Git Guide' }]}
      >
        <span className="border-gold/50 text-gold inline-block rounded-full border px-3.5 py-1 text-xs font-bold tracking-widest uppercase">
          Group 01 · CSE 346.2
        </span>
      </PageHeader>

      <Container className="max-w-4xl space-y-14 py-10 sm:py-14">
        <nav aria-label="Steps" className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
          {STEPS.map((step, index) => (
            <a
              key={step.short}
              href={`#step-${index + 1}`}
              className="border-line shadow-card flex flex-col items-center gap-1.5 rounded-2xl border bg-white px-1.5 py-3.5 text-center text-sm font-semibold transition-transform hover:-translate-y-1"
            >
              <span className="bg-gold grid size-8 place-items-center rounded-full font-extrabold">
                {index + 1}
              </span>
              {step.short}
            </a>
          ))}
        </nav>

        <section>
          <SectionHeader
            eyebrow="Do this once"
            title="Before you start"
            description="Five things to set up. After this you never repeat it."
          />
          <ul className="mb-5 grid gap-2.5">
            {SETUP_ITEMS.map((item) => (
              <li
                key={item.title}
                className="border-line grid gap-1 rounded-xl border bg-white px-4 py-3 sm:grid-cols-[12.5rem_1fr] sm:gap-3"
              >
                <b>{item.title}</b>
                <span className="text-muted">{item.text}</span>
              </li>
            ))}
          </ul>
          <p className="text-muted">Then tell Git who you are:</p>
          <CodeBlock commands={GIT_IDENTITY_COMMANDS} />
          <p className={TIP}>
            <b>Tip:</b> Use the same email as your GitHub account.
          </p>
        </section>

        <section>
          <SectionHeader
            eyebrow="The workflow"
            title="The 6 steps"
            description="Follow them in order, every time you start working. Use the Copy button, then paste in your terminal."
          />
          <div className="space-y-5">
            {STEPS.map((step, index) => (
              <Card
                as="article"
                key={step.short}
                id={`step-${index + 1}`}
                className="flex scroll-mt-24 flex-col gap-3 sm:flex-row sm:gap-5"
              >
                <div className="bg-gold shadow-card grid size-12 shrink-0 place-items-center rounded-xl text-xl font-extrabold">
                  {index + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  {step.blocks.map((block, blockIndex) => (
                    <StepBlock key={blockIndex} block={block} />
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section id="your-code" className="scroll-mt-24">
          <SectionHeader
            eyebrow="Your pages"
            title="Your page code"
            description="Choose your name. Copy each file into your project, then push it from your own GitHub account."
          />
          <MemberCode />
        </section>

        <section>
          <SectionHeader
            eyebrow="What next"
            title="After you send the Pull Request"
            description="Shijan will check your code."
          />
          <div className="grid gap-3">
            {AFTER_PR.map((item) => (
              <Card key={item.title}>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-muted mt-1">{item.text}</p>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <SectionHeader
            eyebrow="Team rules"
            title="Golden rules"
            description="These keep the project clean and free of merge conflicts."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <RuleList title="Do" rules={DO_RULES} />
            <RuleList title="Do not" rules={DONT_RULES} bad />
          </div>
        </section>

        <section>
          <SectionHeader
            eyebrow="Quick reference"
            title="Command cheat sheet"
            description="Replace your-name with your own branch name."
          />
          <Card padded={false} className="divide-line divide-y">
            {CHEAT_SHEET.map(({ command, text }) => (
              <div
                key={command}
                className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 px-4 py-3 sm:grid-cols-[16rem_1fr_auto]"
              >
                <code className="bg-tint text-brand w-fit rounded-md px-2 py-0.5 font-mono text-sm break-all">
                  {command}
                </code>
                <span className="col-start-1 row-start-2 sm:col-start-2 sm:row-start-1">
                  {text}
                </span>
                <CopyButton
                  text={command}
                  className="col-start-2 row-start-1 sm:col-start-3"
                />
              </div>
            ))}
          </Card>
        </section>

        <section>
          <SectionHeader
            eyebrow="Help"
            title="Common problems"
            description="Tap a problem to see the fix."
          />
          <Accordion items={PROBLEMS} />
        </section>

        <div className="bg-brand rounded-3xl p-8 text-white">
          <h2 className="text-2xl font-bold">Stuck at any step?</h2>
          <p className="mt-2 text-white/80">
            Do not wait. Send a screenshot of your terminal to the team lead.
          </p>
          <p className="mt-4">
            <b>{TEAM_LEAD.name}</b> (Team Lead)
          </p>
          <p className="text-white/80">WhatsApp: {TEAM_LEAD.whatsapp}</p>
          <p className="text-white/80">Email: {TEAM_LEAD.email}</p>
        </div>
      </Container>
    </>
  )
}
