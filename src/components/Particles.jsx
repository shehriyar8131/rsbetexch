const DOTS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  size:     Math.random() * 4 + 2,
  left:     Math.random() * 100,
  delay:    Math.random() * 14,
  duration: Math.random() * 10 + 12,
  color:
    i % 3 === 0 ? 'rgba(212,175,55,0.55)'
    : i % 3 === 1 ? 'rgba(138,43,226,0.45)'
    : 'rgba(255,255,255,0.28)',
}))

export default function Particles() {
  return (
    <div className="rbe-particles" aria-hidden="true">
      {DOTS.map(p => (
        <div
          key={p.id}
          className="rbe-particle"
          style={{
            width:             p.size,
            height:            p.size,
            left:              `${p.left}%`,
            background:        p.color,
            boxShadow:         `0 0 ${p.size * 2}px ${p.color}`,
            animationDelay:    `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  )
}
