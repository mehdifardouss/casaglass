import { Bath, Droplets, Flame, Waves } from 'lucide-react'

const icons = {
  bath: Bath,
  droplet: Droplets,
  heater: Flame,
  waves: Waves,
}

export default function ServiceCard({ service }) {
  const Icon = icons[service.icon]

  return (
    <article className="service-card">
      <span className="service-card__icon" aria-hidden="true"><Icon size={22} strokeWidth={1.8} /></span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <a href="#contact" className="service-card__link">Décrire mon besoin <span aria-hidden="true">→</span></a>
    </article>
  )
}
