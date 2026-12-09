export default function CTASection() {
  return (
    <section className="cta-panel section-wrap" aria-labelledby="cta-heading">
      <div className="cta-panel__inner">
        <div>
          <p className="eyebrow eyebrow--light">Un projet de plomberie ?</p>
          <h2 id="cta-heading">Décrivons ensemble<br />la prochaine étape.</h2>
        </div>
        <a className="button button--light" href="#contact">Faire une demande <span aria-hidden="true">→</span></a>
      </div>
    </section>
  )
}
