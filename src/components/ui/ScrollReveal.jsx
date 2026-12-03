import useScrollReveal from '../../hooks/useScrollReveal'

export default function ScrollReveal({ children, delay = 0, className = '' }) {
  const ref = useScrollReveal()

  return (
    <div
      ref={ref}
      data-reveal
      style={delay ? { '--d': `${delay}ms` } : undefined}
      className={className}
    >
      {children}
    </div>
  )
}
