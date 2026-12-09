const phone = import.meta.env.VITE_CONTACT_PHONE?.trim()
const email = import.meta.env.VITE_CONTACT_EMAIL?.trim()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="brand brand--footer" href="#top" aria-label="PlombExpress, retour en haut">
          <span className="brand-mark" aria-hidden="true">P</span>
          <span className="brand-name">Plomb<span>Express</span></span>
        </a>
        <p>Une demande de plomberie ? Décrivez votre besoin et échangez avec PlombExpress.</p>
        <div className="footer-links">
          <a href="#services">Services</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
          {phone && <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>Téléphone</a>}
          {email && <a href={`mailto:${email}`}>E-mail</a>}
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PlombExpress</span>
          <a href="#top">Retour en haut ↑</a>
        </div>
      </div>
    </footer>
  )
}
