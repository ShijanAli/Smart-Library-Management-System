import { PagePlaceholder } from '@/components/common'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function AboutPage() {
  useDocumentTitle('About Us')
  return (
    <PagePlaceholder
      title="About Us"
      description="The team and the idea behind Smart Library"
      todo={[
        'Mission text, StatCards and FeatureCards',
        'Team section from data/team.js',
      ]}
    />
  )
}
