import { services } from '../../data/services'
import ServiceCard from './ServiceCard'

export default function ServicesGrid() {
  return (
    <section className="services-section section-wrap" id="services" aria-labelledby="services-heading">
      <div className="section-heading">
        <p className="eyebrow">Nos services</p>
        <h2 id="services-heading">Comment pouvons-nous<br className="desktop-break" /> vous aider ?</h2>
        <p>Choisissez le sujet qui correspond le mieux à votre besoin, puis précisez les détails dans votre demande.</p>
      </div>

      <div className="services-grid">
        {services.map((service) => <ServiceCard key={service.id} service={service} />)}
      </div>
    </section>
  )
}
