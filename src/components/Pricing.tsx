interface Plan {
  name: string
  italic?: boolean
  audience: string
  price: string
  priceSuffix?: string
  per: string
  features: string[]
  cta: string
  ctaStyle?: 'pill' | 'gold'
  featured?: boolean
}

const PLANS: Plan[] = [
  {
    name: 'Free',
    audience: 'Cidadãos & teste',
    price: 'R$ 0',
    per: 'por mês · sempre grátis',
    features: [
      '3 análises por mês',
      'Documentos até 5 páginas',
      'Chat jurídico limitado',
      'Sem relatório PDF exportável',
    ],
    cta: 'Criar conta',
  },
  {
    name: 'Starter',
    audience: 'Advogados autônomos',
    price: 'R$ 97',
    priceSuffix: '/ mês',
    per: 'faturado mensal',
    features: [
      '20 análises por mês · até 50 págs',
      'Análise completa de risco',
      'Chat jurídico ilimitado',
      'Relatório PDF assinável',
      'Histórico e busca',
    ],
    cta: 'Começar trial · 14d',
  },
  {
    name: 'Professional',
    audience: 'Pequenos escritórios',
    price: 'R$ 297',
    priceSuffix: '/ mês',
    per: 'faturado mensal · até 3 usuários',
    features: [
      '100 análises por mês · até 200 págs',
      'Geração de minutas com seus modelos',
      'Busca semântica em jurisprudência',
      'Comparação inteligente de versões',
      'Suporte prioritário em até 4h',
    ],
    cta: 'Assinar Professional',
    ctaStyle: 'gold',
    featured: true,
  },
  {
    name: 'Business',
    audience: 'Escritórios médios',
    price: 'R$ 897',
    priceSuffix: '/ mês',
    per: '10 usuários · página ilimitada',
    features: [
      'Análises ilimitadas · até 500 págs',
      'API REST documentada',
      'Monitoramento de obrigações',
      'Relatórios de conformidade LGPD',
      'SSO e logs de auditoria',
    ],
    cta: 'Falar com vendas',
  },
  {
    name: 'Enterprise',
    italic: true,
    audience: 'Grandes bancas & corporativo',
    price: 'Sob consulta',
    per: 'contrato anual',
    features: [
      'Fine‑tuning sobre o seu corpus',
      'Integração com PJe, SAJ, Astrea',
      'SLA de 99,9% e DPA dedicado',
      'CSM e onboarding presencial',
      'Implementação em até 30 dias',
    ],
    cta: 'Solicitar proposta',
  },
]

export function Pricing() {
  return (
    <section id="planos">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="label">§ 05 — Tabela de Honorários</div>
            <h2>
              Comece <em>grátis.</em> Cresça quando o escritório crescer.
            </h2>
          </div>
          <p className="lede">
            Sem fidelidade, sem setup, sem implementação. Cancele em um clique. Para escritórios com
            mais de 50 advogados, fale com nosso time corporativo.
          </p>
        </div>

        <div className="pricing">
          {PLANS.map((p) => {
            const ctaCls =
              p.ctaStyle === 'gold' ? 'pill gold' : p.featured ? 'pill solid' : 'pill'
            return (
              <div className={`price${p.featured ? ' feat' : ''}`} key={p.name}>
                {p.featured && <span className="ribbon">Mais escolhido</span>}
                <h4>{p.italic ? <em>{p.name}</em> : p.name}</h4>
                <div className={`who${p.featured ? ' muted' : ''}`}>{p.audience}</div>
                <div className="price-num" style={p.price.length > 6 ? { fontSize: 42 } : undefined}>
                  {p.price}
                  {p.priceSuffix && <small>{p.priceSuffix}</small>}
                </div>
                <div className={`per${p.featured ? ' muted' : ''}`}>{p.per}</div>
                <ul>
                  {p.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
                <div className="cta">
                  <button className={ctaCls} type="button">
                    {p.cta}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
