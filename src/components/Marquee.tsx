const ITEMS = [
  'Lex et Intellegentia',
  'Direito Brasileiro',
  'STF · STJ · TRT · TJSP',
  'LGPD · Marco Legal IA',
  'Pareceres em 45 segundos',
]

export function Marquee() {
  const doubled = [...ITEMS, ...ITEMS]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i}>
            {item} <span className="dot" />
          </span>
        ))}
      </div>
    </div>
  )
}
