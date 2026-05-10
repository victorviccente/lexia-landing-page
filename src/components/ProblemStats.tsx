import { useInView } from '../hooks/useInView'
import { useCountUp } from '../hooks/useCountUp'

interface Stat {
  prefix?: string
  value: number
  suffix?: string
  decimals?: number
  italicValue?: boolean
  label: string
  body: string
}

const STATS: Stat[] = [
  {
    value: 1.4,
    suffix: 'M',
    decimals: 1,
    italicValue: true,
    label: 'Advogados na OAB · 2024',
    body: 'Mais profissionais do que qualquer outro país, e ainda assim o acesso à análise jurídica permanece caro e desigual.',
  },
  {
    prefix: '+',
    value: 340,
    suffix: '%',
    label: 'Adoção de AI Legal · 22→24',
    body: 'O uso de ferramentas de IA por escritórios brasileiros explodiu. A janela para construir o vencedor local é agora.',
  },
  {
    prefix: '−',
    value: 70,
    suffix: '%',
    label: 'Custo por token · 24m',
    body: 'Modelos de fronteira ficaram radicalmente mais baratos — viabilizando preços acessíveis ao mercado brasileiro.',
  },
  {
    prefix: 'R$ ',
    value: 12.4,
    suffix: 'bi',
    decimals: 1,
    italicValue: true,
    label: 'TAM serviços jurídicos digitais',
    body: 'Mercado endereçável robusto, com clareza regulatória crescente após o Marco Legal da IA (PL 2338/2023).',
  },
]

function StatBlock({ stat, active }: { stat: Stat; active: boolean }) {
  const display = useCountUp({
    end: stat.value,
    decimals: stat.decimals ?? 0,
    duration: 1600,
    active,
  })
  const formatted =
    stat.decimals && stat.decimals > 0
      ? display.toFixed(stat.decimals).replace('.', ',')
      : Math.round(display).toString()

  return (
    <div className="stat">
      <div className="num">
        {stat.prefix}
        {stat.italicValue ? <em>{formatted}</em> : formatted}
        {stat.suffix}
      </div>
      <div className="lbl">{stat.label}</div>
      <p>{stat.body}</p>
    </div>
  )
}

export function ProblemStats() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.25 })

  return (
    <section className="problem" id="problema">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="label">§ 01 — O Estado da Arte</div>
            <h2>
              Um milhão e <em>quatrocentos mil</em> advogados. E ainda assim, lento.
            </h2>
          </div>
          <p className="lede">
            O Brasil tem o maior corpo de advogados por habitante do mundo — mas a análise de um
            contrato simples ainda custa centenas de reais e dias de revisão. A IA generativa,
            finalmente, mudou a equação.
          </p>
        </div>

        <div className="stats" ref={ref}>
          {STATS.map((stat, i) => (
            <StatBlock key={i} stat={stat} active={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
