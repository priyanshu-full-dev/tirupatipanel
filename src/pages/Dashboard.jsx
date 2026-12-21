import { CheckCircle2, Layers, Palette, Route } from 'lucide-react'

const stack = [
  { name: 'Vite + React 19', description: 'Fast dev server & JSX setup', icon: Layers },
  { name: 'Tailwind CSS', description: 'Utility-first styling configured', icon: Palette },
  { name: 'React Router', description: 'Client-side routing ready', icon: Route },
  { name: 'Lucide Icons', description: 'Clean SVG icon library', icon: CheckCircle2 },
]

export default function Dashboard() {
  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Your React project is ready. Start adding your pages and components inside{' '}
          <code className="px-1.5 py-0.5 rounded bg-slate-200/70 text-slate-800 text-xs">
            src/
          </code>
          .
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {stack.map(({ name, description, icon: Icon }) => (
          <div
            key={name}
            className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-4"
          >
            <div className="p-2.5 rounded-lg bg-slate-100 text-slate-700">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">{name}</h2>
              <p className="mt-1 text-sm text-slate-500">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
