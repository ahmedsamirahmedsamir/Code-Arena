import { Link, Outlet, useLocation } from 'react-router-dom'
import { ScrollToTop } from '@/components/ScrollToTop'
import { SketchBox } from '@/components/sketch'
import { routes } from '@/lib/navigation'

function LayoutHeader() {
  const { pathname } = useLocation()
  const onTriePage = pathname.startsWith(routes.trie)

  return (
    <header className="sticky top-0 z-50 border-b-2 border-dashed border-slate-300/80 bg-[var(--color-surface)]/90 backdrop-blur-sm">
      <div className="mx-auto flex w-full items-center justify-between px-4 py-3 sm:px-6">
        <Link to={routes.home} className="group flex items-center gap-2.5">
          <SketchBox fill="#fde047" stroke="#1e293b" seed={99} padding="0.35rem" roughness={1.8}>
            <span className="font-[family-name:var(--font-display)] text-sm font-bold leading-none text-slate-900">
              CA
            </span>
          </SketchBox>
          <span>
            <span className="block font-[family-name:var(--font-display)] text-lg font-bold leading-tight text-slate-900 group-hover:text-blue-800">
              Code Arena
            </span>
            <span className="font-hand hidden text-sm text-slate-500 sm:block">Learn by building</span>
          </span>
        </Link>
        {!onTriePage && (
          <Link
            to={routes.trie}
            className="font-hand rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-bold text-slate-700 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800"
          >
            Trie
          </Link>
        )}
      </div>
    </header>
  )
}

export function Layout() {
  return (
    <div className="paper-bg flex min-h-screen flex-col">
      <ScrollToTop />
      <LayoutHeader />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  )
}
