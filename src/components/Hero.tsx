export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="grid">
          <div>
            <div className="kicker">
              <span className="mono">Edital nº 1 — 2026</span>
              <span className="line" />
              <span className="stamp">Beta · Convite aberto</span>
            </div>

            <h1 className="headline">
              Pareceres em <em>minutos,</em>
              <br />
              não em <span className="small-cap">semanas.</span>
            </h1>

            <p className="deck">
              <span className="drop">A</span>plataforma de análise jurídica treinada sobre
              legislação, jurisprudência e doutrina <em>brasileiras</em> — para
              escritórios, jurídicos internos e cidadãos que precisam de respostas
              claras, rastreáveis e citáveis.
            </p>

            <div className="hero-ct">
              <button className="pill accent" type="button">
                Começar gratuitamente
              </button>
              <button className="pill" type="button">
                Solicitar demonstração
              </button>
              <span className="mono muted">Sem cartão · 3 análises grátis/mês</span>
            </div>

            <div className="byline">
              <div className="av">L</div>
              <div>
                <div style={{ fontWeight: 600 }}>Conforme LGPD · Zero&#8209;retention nos modelos</div>
                <small>
                  Pareceres não treinam o modelo. Documentos criptografados em repouso e em trânsito.
                </small>
              </div>
            </div>
          </div>

          <aside className="specimen" aria-hidden="true">
            <div className="spec-head">
              <span className="tag">Análise · Lexia v1.0</span>
              <span className="mono muted">PROC. 04.2026</span>
            </div>
            <div className="spec-doc">
              <h4>Contrato de Prestação de Serviços</h4>
              <div className="center">12 págs · revisado em 38 s · score 64/100</div>

              <p>
                <b>Cláusula 4ª.</b> O prazo de vigência será de 24 (vinte e quatro) meses, prorrogável
                automaticamente por iguais períodos&hellip;
              </p>

              <div className="clause high">
                <span className="badge high">Risco Alto</span>
                <p style={{ margin: 0 }}>
                  <b>5ª — Multa rescisória.</b> Penalidade de 50% do valor remanescente do contrato em
                  caso de rescisão pela <em>Contratante</em>, sem reciprocidade prevista.
                </p>
              </div>

              <div className="clause med">
                <span className="badge med">Atenção</span>
                <p style={{ margin: 0 }}>
                  <b>9ª — Foro de eleição.</b> Comarca diversa do domicílio da parte aderente — possível
                  abusividade (CDC art. 51, IV).
                </p>
              </div>

              <p>
                <b>Cláusula 11ª.</b> Confidencialidade vigora por 5 anos após a extinção do vínculo,
                abrangendo informações técnicas e comerciais.
              </p>
            </div>
            <div className="spec-foot">
              <div>
                Risco<b className="acc">Alto</b>
              </div>
              <div>
                Cláusulas<b>14</b>
              </div>
              <div>
                Tempo<b>00:38</b>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
