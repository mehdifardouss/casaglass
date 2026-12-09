import { ArrowDown, Droplets } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero section-wrap" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot" /> Plomberie & installation</p>
        <h1 id="hero-title">La plomberie,<br /><span>en toute simplicité.</span></h1>
        <p className="hero-lede">
          Une demande de réparation, d’installation ou de conseil ? Décrivez votre besoin
          et préparez une demande de devis auprès de PlombExpress.
        </p>
        <div className="hero-actions">
          <a className="button" href="#contact">Parler de votre projet <ArrowDown size={17} /></a>
          <a className="text-link" href="#services">Voir les services <span aria-hidden="true">→</span></a>
        </div>
        <p className="hero-note"><Droplets size={16} aria-hidden="true" /> Un formulaire clair pour décrire votre besoin.</p>
      </div>

      <div className="hero-art" aria-hidden="true">
        <div className="art-glow" />
        <div className="art-card art-card--top"><span className="art-card__icon"><Droplets size={18} /></span><span>Votre demande<br />commence ici</span></div>
        <svg className="pipe-illustration" viewBox="0 0 540 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M92 402V222C92 196 113 175 139 175H230V115C230 89 251 68 277 68H370" stroke="#D6E4E8" strokeWidth="46" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M92 402V222C92 196 113 175 139 175H230V115C230 89 251 68 277 68H370" stroke="#F8FBFC" strokeWidth="25" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M92 402V222C92 196 113 175 139 175H230V115C230 89 251 68 277 68H370" stroke="#F08C42" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M369 68H438V142" stroke="#D6E4E8" strokeWidth="46" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M369 68H438V142" stroke="#F8FBFC" strokeWidth="25" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M369 68H438V142" stroke="#27829B" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="61" y="370" width="62" height="62" rx="22" fill="#F08C42" />
          <path d="M86 396C86 389 91 384 98 384C105 384 110 389 110 396C110 406 98 417 98 417C98 417 86 406 86 396Z" fill="white" />
          <circle cx="98" cy="396" r="4" fill="#F08C42" />
          <circle cx="370" cy="68" r="35" fill="#E5F0F2" />
          <path d="M370 49V87M351 68H389" stroke="#27829B" strokeWidth="9" strokeLinecap="round" />
          <circle cx="438" cy="142" r="25" fill="#FFF2E8" />
          <path d="M438 130V154M426 142H450" stroke="#F08C42" strokeWidth="7" strokeLinecap="round" />
          <path d="M152 322C152 309 162 299 175 299C188 299 198 309 198 322C198 341 175 361 175 361C175 361 152 341 152 322Z" fill="#27829B" />
          <circle cx="175" cy="322" r="7" fill="white" />
        </svg>
        <div className="art-card art-card--bottom"><span className="art-card__check">✓</span><span>Diagnostic<br />et conseils</span></div>
        <span className="art-caption">Plomberie du quotidien</span>
      </div>
    </section>
  )
}
