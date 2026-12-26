const views = [
  ['glossary', 'Glossary'],
  ['formulas', 'Formulas & rules'],
  ['constants', 'Constants & units'],
  ['maths', 'Maths help'],
  ['sources', 'Further reading'],
]
export function ReferenceNav({ current }: { current: string }) {
  return (
    <nav className="study-tabs" aria-label="Reference sections">
      {views.map(([key, label]) => (
        <a
          key={key}
          href={key === 'maths' ? '#/maths' : '#/reference/' + key}
          aria-current={key === current ? 'page' : undefined}
        >
          {label}
        </a>
      ))}
    </nav>
  )
}
