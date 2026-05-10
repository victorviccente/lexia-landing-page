export function CTA() {
  return (
    <section className="cta-band">
      <div className="wrap">
        <div className="row">
          <div>
            <div className="mono" style={{ color: 'var(--gold-bright)', marginBottom: 18 }}>
              § 09 — Convite
            </div>
            <h2>
              Abra o primeiro <em>contrato</em>
              <br />
              nos próximos cinco minutos.
            </h2>
            <p>
              Crie a conta, arraste o documento, leia o parecer. Sem cartão, sem call de descoberta,
              sem onboarding obrigatório. Você sente a diferença antes de gastar um centavo.
            </p>
            <div className="signature">— A casa da inteligência jurídica brasileira.</div>
          </div>
          <div className="actions">
            <button className="pill solid" type="button">
              Começar gratuitamente &rarr;
            </button>
            <button className="pill" type="button">
              Agendar demonstração
            </button>
            <span className="mono" style={{ color: 'rgba(242,236,223,.5)', marginTop: 6 }}>
              SP · RJ · BH · POA · BSB · Atendimento das 8h às 20h
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
