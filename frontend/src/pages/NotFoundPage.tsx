import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import { routes } from '@/lib/navigation'
import { SketchBox, SketchButton, SketchHighlight } from '@/components/sketch'

export function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <SketchBox fill="#fde047" stroke="#1e293b" seed={404} padding="1.5rem 2rem" className="sketch-tilt-left">
        <p className="font-[family-name:var(--font-display)] text-6xl font-bold text-slate-900">404</p>
      </SketchBox>
      <h1 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-bold text-slate-900">
        <SketchHighlight type="circle" color="#f9a8d4" padding={10}>
          Page not found
        </SketchHighlight>
      </h1>
      <p className="font-hand mt-3 text-lg text-slate-600">
        That phase, topic, or problem does not exist in the curriculum yet.
      </p>
      <Link to={routes.home} className="mt-8">
        <SketchButton elevation={3}>
          <Home className="h-4 w-4" />
          Back to home
        </SketchButton>
      </Link>
    </div>
  )
}
