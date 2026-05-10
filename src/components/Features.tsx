export function Features() {
  return (
    <section id="produto">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="label">§ 02 — O Produto</div>
            <h2>
              Cinco <em>instrumentos</em> para o trabalho jurídico moderno.
            </h2>
          </div>
          <p className="lede">
            Cada módulo foi desenhado para substituir uma etapa repetitiva do dia a dia — devolvendo
            ao profissional o tempo que importa: o do raciocínio jurídico.
          </p>
        </div>

        <div className="features-grid">
          <div className="ft span8 dark">
            <div className="num">F&#8209;01 / Análise de Contratos</div>
            <h3>
              Da capa à <em>última cláusula</em>, em menos de um minuto.
            </h3>
            <p>
              Upload de PDF ou DOCX. A Lexia extrai cláusulas, classifica risco em três níveis,
              mapeia obrigações e devolve um resumo executivo com indicação da base legal de cada
              apontamento.
            </p>
            <div className="vis">
              <div className="clause-stack">
                <div className="row high">
                  <span className="pip" />
                  <span>Cláusula 5ª — Multa rescisória 50%, sem reciprocidade</span>
                  <span className="lvl">Alto · CDC</span>
                </div>
                <div className="row med">
                  <span className="pip" />
                  <span>Cláusula 9ª — Foro de eleição em comarca diversa</span>
                  <span className="lvl">Médio · 51 IV</span>
                </div>
                <div className="row low">
                  <span className="pip" />
                  <span>Cláusula 11ª — Confidencialidade 5 anos pós&#8209;término</span>
                  <span className="lvl">Baixo · OK</span>
                </div>
                <div className="row med">
                  <span className="pip" />
                  <span>Cláusula 14ª — Reajuste por IGP&#8209;M sem teto</span>
                  <span className="lvl">Médio · Rev.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="ft span4">
            <div className="num">F&#8209;02 / Chat Jurídico</div>
            <h3>
              Pergunte ao <em>documento.</em>
            </h3>
            <p>
              RAG sobre o contrato carregado. Cite passagens, peça reescritas, compare versões — tudo
              em linguagem natural.
            </p>
            <div className="vis">
              <div
                className="chat"
                style={{
                  background: 'var(--paper-3)',
                  color: 'var(--ink)',
                  padding: 16,
                  fontSize: 13.5,
                }}
              >
                <div className="msg u" style={{ background: 'transparent', borderLeftColor: 'var(--rule-soft)' }}>
                  <div className="who" style={{ color: 'var(--muted)' }}>Você</div>
                  Posso pedir reciprocidade na multa rescisória?
                </div>
                <div className="msg" style={{ background: 'transparent', borderLeftColor: 'var(--accent)' }}>
                  <div className="who" style={{ color: 'var(--accent)' }}>Lexia</div>
                  Sim — a redação atual é unilateral. Sugestão: &ldquo;&hellip;aplicável a ambas as partes em caso
                  de rescisão imotivada, observado o art. 473 CC.&rdquo;
                </div>
              </div>
            </div>
          </div>

          <div className="ft span4">
            <div className="num">F&#8209;03 / Score de Risco</div>
            <h3>
              Um <em>número</em> para cada documento.
            </h3>
            <p>
              Algoritmo proprietário pondera severidade × probabilidade × ramo do direito. Comparável
              entre contratos.
            </p>
            <div className="vis">
              <div className="gauge">
                {[40, 65, 85, 55, 30, 48, 72, 25].map((h, i) => {
                  const cls = i === 2 ? 'b acc' : i === 3 ? 'b gold' : i === 6 ? 'b acc' : 'b'
                  return (
                    <div
                      key={i}
                      className={cls}
                      style={{ height: `${h}%`, animationDelay: `${i * 60}ms` }}
                    />
                  )
                })}
              </div>
              <div className="gauge-lbl">Distribuição · 248 contratos analisados · jan→abr 2026</div>
            </div>
          </div>

          <div className="ft span4">
            <div className="num">F&#8209;04 / Jurisprudência</div>
            <h3>
              Busca <em>semântica</em> no STF, STJ e TJs.
            </h3>
            <p>
              Encontre acórdãos por significado — não por palavras&#8209;chave. Ementa, voto e citação
              prontos para colar na peça.
            </p>
            <div className="vis">
              <div className="clause-stack">
                <div className="row">
                  <span className="pip" style={{ background: '#3F6B3F' }} />
                  <span>STJ REsp 1.842.911/SP · 4ª Turma · 2024</span>
                  <span className="lvl">98%</span>
                </div>
                <div className="row">
                  <span className="pip" style={{ background: '#3F6B3F' }} />
                  <span>TJSP Apelação 1003425&#8209;12 · 38ª Câmara</span>
                  <span className="lvl">94%</span>
                </div>
                <div className="row">
                  <span className="pip" style={{ background: 'var(--gold)' }} />
                  <span>STF RE 901.623 · Pleno · 2023</span>
                  <span className="lvl">88%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="ft span12">
            <div className="num">F&#8209;05 / Pipeline Completo</div>
            <h3 style={{ maxWidth: '24ch' }}>
              De documento bruto a <em>parecer assinável</em> — sem retrabalho manual.
            </h3>
            <p style={{ maxWidth: '64ch' }}>
              Toda análise passa pelo mesmo fluxo determinístico, com observabilidade
              ponta&#8209;a&#8209;ponta. Você sabe sempre onde cada apontamento foi gerado, qual modelo
              respondeu e quais trechos do documento sustentam a conclusão.
            </p>
            <div className="vis">
              <div className="timeline">
                <div className="step">
                  <span className="n">01 · Upload</span>PDF/DOCX assinado, OCR automático para documentos
                  escaneados.
                </div>
                <div className="step">
                  <span className="n">02 · Extração</span>Texto chunked em 3k tokens com sobreposição de
                  200, embeddings em pgvector.
                </div>
                <div className="step">
                  <span className="n">03 · Análise</span>Claude com prompt de cláusula&#8209;por&#8209;cláusula
                  validado por advogados parceiros.
                </div>
                <div className="step">
                  <span className="n">04 · Validação</span>Cross&#8209;check de citações jurisprudenciais
                  antes de publicar a resposta.
                </div>
                <div className="step">
                  <span className="n">05 · Parecer</span>Relatório PDF com sumário, riscos, recomendações
                  e disclaimer obrigatório.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
