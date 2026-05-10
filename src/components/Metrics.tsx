const METRICS = [
  {
    label: 'MRR',
    name: 'Monthly Recurring Revenue',
    freq: 'Diário',
    targets: [
      { period: 'Mês 6', value: 'R$ 50k' },
      { period: 'Mês 12', value: 'R$ 150k' },
    ],
  },
  {
    label: 'Latência',
    name: 'Análise · 95º percentil',
    freq: 'Tempo real',
    targets: [
      { period: 'Mês 6', value: '< 60s' },
      { period: 'Mês 12', value: '< 45s' },
    ],
  },
  {
    label: 'NPS',
    name: 'Net Promoter Score',
    freq: 'Mensal',
    targets: [
      { period: 'Mês 6', value: '≥ 45' },
      { period: 'Mês 12', value: '≥ 55' },
    ],
  },
  {
    label: 'Churn',
    name: 'Cancelamento mensal',
    freq: 'Mensal',
    targets: [
      { period: 'Mês 6', value: '< 5%' },
      { period: 'Mês 12', value: '< 3%' },
    ],
  },
  {
    label: 'Análises',
    name: 'Documentos processados/mês',
    freq: 'Semanal',
    targets: [
      { period: 'Mês 6', value: '2.000' },
      { period: 'Mês 12', value: '8.000' },
    ],
  },
  {
    label: 'Custo',
    name: 'Por análise (IA + infra)',
    freq: 'Semanal',
    targets: [
      { period: 'Mês 6', value: '< R$ 1,50' },
      { period: 'Mês 12', value: '< R$ 1,00' },
    ],
  },
]

export function Metrics() {
  return (
    <section className="metrics-band">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="label">§ 07 — Métricas de Sucesso</div>
            <h2>
              O que <em>contamos</em>. Toda semana.
            </h2>
          </div>
          <p className="lede">
            OKRs públicos com a equipe e disponíveis sob NDA para investidores. A operação só é boa
            se for medida — e a medição só é honesta se for compartilhada.
          </p>
        </div>

        <div className="metrics-grid">
          {METRICS.map((m) => (
            <div className="metric" key={m.label}>
              <div className="head">
                <span className="label">{m.label}</span>
                <span className="freq">{m.freq}</span>
              </div>
              <h4>{m.name}</h4>
              <div className="targets">
                {m.targets.map((t) => (
                  <div key={t.period}>
                    {t.period}
                    <b>{t.value}</b>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
