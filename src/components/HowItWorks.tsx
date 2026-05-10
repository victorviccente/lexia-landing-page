const STEPS = [
  {
    n: '01',
    title: 'Envio',
    desc: 'Arraste o PDF ou DOCX. OCR automático para documentos escaneados, suporte a contratos multi‑volume.',
    meta: '≤ 8s',
  },
  {
    n: '02',
    title: 'Compreensão',
    desc: 'O documento é decomposto em cláusulas, indexado em base vetorial e cruzado com o repositório jurisprudencial.',
    meta: '≤ 12s',
  },
  {
    n: '03',
    title: 'Parecer',
    desc: 'Lexia entrega cláusulas críticas, score de risco e fundamentação legal — com citação rastreável de cada apontamento.',
    meta: '≤ 22s',
  },
  {
    n: '04',
    title: 'Diálogo',
    desc: 'Chat aberto para refinar, comparar com outras versões, gerar minutas alternativas e exportar para revisão final.',
    meta: '∞',
  },
]

export function HowItWorks() {
  return (
    <section id="fluxo" style={{ background: 'var(--paper-2)' }}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="label">§ 06 — O Procedimento</div>
            <h2>
              Quatro <em>passos.</em> Quarenta e cinco segundos.
            </h2>
          </div>
          <p className="lede">
            Do upload ao parecer, o tempo médio (95º percentil) é inferior a um minuto — mesmo para
            contratos de cem páginas. Tudo é auditável e exportável.
          </p>
        </div>

        <div className="flow">
          {STEPS.map((s) => (
            <div className="step" key={s.n}>
              <div className="step-n">{s.n}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
              <div className="meta">{s.meta}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
