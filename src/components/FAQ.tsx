const ITEMS = [
  {
    open: true,
    q: 'A Lexia substitui o trabalho de um advogado?',
    a: 'Não. A plataforma é uma ferramenta de suporte ao trabalho jurídico — todas as análises trazem disclaimer obrigatório indicando que a leitura final, a estratégia processual e a representação devem partir de um advogado habilitado. Nosso compromisso, em linha com o Estatuto da OAB, é amplificar — não substituir.',
  },
  {
    q: 'Como meus documentos confidenciais são protegidos?',
    a: 'Documentos são criptografados em trânsito (TLS 1.3) e em repouso (AES‑256). A Lexia opera com configuração de zero‑retention nas APIs de modelo, ou seja: nada do que você envia é usado para treinamento. Logs de auditoria estão disponíveis nos planos Business e Enterprise.',
  },
  {
    q: 'Quais modelos de IA estão por trás?',
    a: 'O motor principal usa Claude Sonnet 4 (Anthropic) com janela de 200k tokens. Para tarefas estruturadas há fallback com GPT‑4o. Embeddings são gerados com text‑embedding‑3‑large e armazenados em pgvector. Para Enterprise, oferecemos fine‑tuning sobre o seu corpus.',
  },
  {
    q: 'Posso integrar a Lexia ao meu sistema (PJe, Astrea, SAJ)?',
    a: 'Sim. A partir do plano Business, oferecemos API REST documentada. No Enterprise, fazemos integração assistida com os principais sistemas de gestão de escritórios e tribunais brasileiros, com onboarding presencial de até 30 dias.',
  },
  {
    q: 'Como vocês lidam com alucinações do modelo?',
    a: 'Toda citação jurisprudencial passa por validação cruzada contra fonte oficial antes da entrega. Cláusulas e recomendações vêm com âncora ao trecho original do documento. Mesmo assim, mantemos disclaimer permanente e recomendamos revisão humana para decisões críticas.',
  },
  {
    q: 'Existe trial gratuito? Preciso passar cartão?',
    a: 'O plano Free é permanentemente gratuito (3 análises/mês). Os planos pagos oferecem trial de 14 dias sem necessidade de cartão. Cancelamento em um clique, sem cláusula de fidelidade.',
  },
  {
    q: 'Vocês são compatíveis com a LGPD e o Marco Legal da IA?',
    a: 'Sim. Operamos com base legal explícita para tratamento, política de privacidade transparente, direito de exclusão, DPO contratado e DPA com fornecedores (Anthropic, OpenAI). Acompanhamos o PL 2338/2023 e a Resolução CNJ 385/2023.',
  },
  {
    q: 'O que acontece se eu cancelar minha assinatura?',
    a: 'Acesso até o fim do ciclo pago, sem cobrança recorrente. Seus documentos e análises continuam disponíveis para download por 60 dias. Após esse prazo, são definitivamente excluídos conforme nossa política de retenção LGPD.',
  },
]

export function FAQ() {
  return (
    <section>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="label">§ 08 — Perguntas Frequentes</div>
            <h2>
              O que perguntam <em>antes</em> de assinar.
            </h2>
          </div>
          <p className="lede">
            Compilamos as dúvidas mais frequentes de advogados e gestores jurídicos durante o nosso
            beta fechado.
          </p>
        </div>

        <div className="faq">
          {ITEMS.map((item, i) => (
            <details key={i} open={item.open}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
