import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { TrieSessionLayout } from '@/contexts/TrieSessionLayout'

import { HomePage } from '@/pages/HomePage'
import { TriePage } from '@/pages/TriePage'
const PhasePage = lazy(() => import('@/pages/PhasePage').then((m) => ({ default: m.PhasePage })))
const TopicPage = lazy(() => import('@/pages/TopicPage').then((m) => ({ default: m.TopicPage })))
const ProblemPage = lazy(() =>
  import('@/pages/ProblemPage').then((m) => ({ default: m.ProblemPage })),
)
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
)

function PageFallback() {
  return (
    <div className="mx-auto flex max-w-6xl items-center justify-center px-4 py-24">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-teal-600 border-t-transparent" />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || undefined}>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route element={<TrieSessionLayout />}>
              <Route path="/trie" element={<TriePage />} />
            </Route>
            <Route path="/phase/:phaseSlug" element={<PhasePage />} />
            <Route path="/phase/:phaseSlug/:topicSlug" element={<TopicPage />} />
            <Route
              path="/phase/:phaseSlug/:topicSlug/:problemSlug"
              element={<ProblemPage />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
