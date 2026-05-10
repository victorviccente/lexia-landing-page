const COLUMNS = [
  {
    title: 'Produto',
    links: [
      'Análise de contratos',
      'Chat jurídico',
      'Jurisprudência',
      'Geração de minutas',
      'API e integrações',
    ],
  },
  {
    title: 'Casa',
    links: ['Manifesto', 'Carreiras', 'Imprensa', 'Blog', 'Contato'],
  },
  {
    title: 'Confiança',
    links: [
      'Política de privacidade',
      'Termos de uso',
      'DPA — empresas',
      'Status do sistema',
      'Reportar vulnerabilidade',
    ],
  },
]

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="colophon">
          <div>
            <div className="brand">Lexia AI</div>
            <p>
              Inteligência jurídica fundada no direito brasileiro. Um produto da 2V Educação. CNPJ
              00.000.000/0001&#8209;00.
            </p>
            <div style={{ marginTop: 24, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <span className="stamp" style={{ transform: 'rotate(-1deg)' }}>
                LGPD&#8209;Compliant
              </span>
              <span
                className="stamp"
                style={{ transform: 'rotate(1.5deg)', color: 'var(--ink)', borderColor: 'var(--ink)' }}
              >
                SOC 2 · em curso
              </span>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h5>{col.title}</h5>
              <ul>
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="legal">
          <span>© 2026 Lexia AI · 2V Educação · Todos os direitos reservados</span>
          <span>Composto em Instrument Serif · Newsreader · JetBrains Mono</span>
          <span>v1.0 · Edição BR</span>
        </div>
      </div>
    </footer>
  )
}
