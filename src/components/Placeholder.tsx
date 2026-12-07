export function Placeholder({ title, coming }: { title: string; coming: string }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-brand">{title}</h1>
      <p className="mt-2 text-ink-soft">Coming in {coming}.</p>
    </div>
  )
}
