import type { Phase } from '@/types/curriculum'
import { routes } from '@/lib/navigation'
import { InlineList } from '@/components/InlineList'

type TopicOrderStripProps = {
  phase: Phase
  linked?: boolean
}

export function TopicOrderStrip({ phase, linked = true }: TopicOrderStripProps) {
  return (
    <nav aria-label="Topics in this phase">
      <InlineList
        items={phase.topics.map((topic) => ({
        key: topic.id,
        label: linked ? topic.title : `${topic.order} ${topic.title}`,
        href: linked ? routes.topic(phase.slug, topic.slug) : undefined,
      }))}
      />
    </nav>
  )
}
