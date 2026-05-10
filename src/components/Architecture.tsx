const STACK = [
  { layer: 'Frontend', tech: 'Next.js 14 · Tailwind', tag: 'SSR' },
  { layer: 'Backend', tech: 'Node.js + Hono', tag: 'TS' },
  { layer: 'Banco', tech: 'PostgreSQL (Supabase)', tag: 'RLS' },
  { layer: 'Vetores', tech: 'pgvector / Pinecone', tag: 'RAG' },
  { layer: 'LLM Principal', tech: 'Claude Sonnet 4', tag: '200k' },
  { layer: 'LLM Fallback', tech: 'GPT‑4o (OpenAI)', tag: 'JSON' },
  { layer: 'Embeddings', tech: 'text‑embedding‑3‑large', tag: '1536d' },
  { layer: 'Fila', tech: 'BullMQ + Redis', tag: 'async' },
  { layer: 'Storage', tech: 'Supabase Storage / S3', tag: 'AES‑256' },
  { layer: 'Observability', tech: 'Sentry + PostHog', tag: 'live' },
]

const FLOW = [
  {
    n: '01',
    title: 'Upload',
    desc: 'PDF/DOCX validados e carregados em storage criptografado, com hash de integridade.',
  },
  {
    n: '02',
    title: 'Extração',
    desc: 'pdfjs/mammoth extrai texto; OCR fallback para escaneados; chunks de 3k tokens, overlap 200.',
  },
  {
    n: '03',
    title: 'Embeddings',
    desc: 'text-embedding-3-large gera vetores 1536d, persistidos em pgvector com índice IVFFlat.',
  },
  {
    n: '04',
    title: 'Análise LLM',
    desc: 'Claude com prompt cláusula-a-cláusula. Documentos > 150k tokens: map-reduce em janelas.',
  },
  {
    n: '05',
    title: 'Validação',
    desc: 'JSON schema parse + cross-check de citações jurisprudenciais contra fonte oficial.',
  },
  {
    n: '06',
    title: 'Entrega',
    desc: 'Resultado salvo, notificação ao usuário, render interativo com highlight no documento original.',
  },
]

export function Architecture() {
  return (
    <section id="arquitetura" style={{ background: 'var(--paper-2)' }}>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="label">§ 03 — A Engenharia</div>
            <h2>
              Construída para <em>auditoria</em>, não para magia.
            </h2>
          </div>
          <p className="lede">
            Toda análise é determinística e rastreável. Stack escolhida para latência baixa, custo
            por análise abaixo de R$ 1,20 e zero‑retention nos modelos. Nada do que você envia treina
            o modelo.
          </p>
        </div>

        <div className="arch">
          <div className="arch-card">
            <div className="label">Stack tecnológico</div>
            <h4>Camadas em produção</h4>
            <ul className="arch-list">
              {STACK.map((s, i) => (
                <li key={i}>
                  <span style={{ color: 'var(--ink)' }}>{s.layer}</span>
                  <span style={{ textAlign: 'right' }}>{s.tech}</span>
                  <small>{s.tag}</small>
                </li>
              ))}
            </ul>
          </div>

          <div className="arch-card">
            <div className="label">Fluxo de análise · 6 estágios</div>
            <h4>Do upload ao parecer</h4>
            <div className="arch-flow">
              {FLOW.map((step, i) => (
                <div className="row" key={i}>
                  <div className="n">{step.n}</div>
                  <div>
                    <div className="step-title">{step.title}</div>
                    <div className="step-desc">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
