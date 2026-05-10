const QUOTES = [
  {
    text: 'Reduzimos em 78% o tempo de revisão inicial em M&A. Hoje, abrimos um novo deal sem medo de perder o weekend.',
    name: 'Mariana Castelo Branco',
    role: 'Sócia · Castelo Branco Advogados, SP',
  },
  {
    text: 'O dashboard de risco por fornecedor virou pauta fixa do meu comitê de auditoria. Uma única tela, todas as obrigações.',
    name: 'Rafael Vieira',
    role: 'Head Jurídico · Indústria de embalagens (faturamento R$ 2,1bi)',
  },
  {
    text: 'Entendi pela primeira vez por que minha multa de aluguel era abusiva. A Lexia me explicou em linguagem que eu sabia ler.',
    name: 'Joana T.',
    role: 'Usuária do plano gratuito · Belo Horizonte',
  },
]

export function Testimonials() {
  return (
    <section id="solucao">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="label">§ 04 — Para Quem</div>
            <h2>
              Três audiências, um <em>mesmo padrão</em> de cuidado.
            </h2>
          </div>
          <p className="lede">
            Do escritório boutique ao cidadão lendo seu contrato de aluguel pela primeira vez: a
            Lexia ajusta a profundidade da análise, mantendo a mesma exigência de rastreabilidade.
          </p>
        </div>

        <div className="quotes">
          {QUOTES.map((q, i) => (
            <div className="q" key={i}>
              <blockquote>{q.text}</blockquote>
              <div className="who">
                <b>{q.name}</b>
                {q.role}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
