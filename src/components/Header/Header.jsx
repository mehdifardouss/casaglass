import { useEffect, useState } from 'react'
import { Menu, Wrench, X } from 'lucide-react'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#deroulement', label: 'Déroulement' },
  { href: '#faq', label: 'Questions fréquentes' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" aria-label="PlombExpress, accueil" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true"><Wrench size={20} /></span>
          <span className="brand-name">Plomb<span>Express</span></span>
        </a>

        <nav className="desktop-nav" aria-label="Navigation principale">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>

        <a className="button button--small header-cta" href="#contact">Demander un devis</a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <nav
        className={`mobile-nav${menuOpen ? ' mobile-nav--open' : ''}`}
        id="mobile-navigation"
        aria-label="Navigation mobile"
        hidden={!menuOpen}
      >
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>
        ))}
        <a className="mobile-nav__cta" href="#contact" onClick={closeMenu}>Demander un devis</a>
      </nav>
    </header>
  )
}
