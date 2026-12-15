import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolio'
import { Icon } from '../components/Icon'

const links = [['Work', '#work'], ['Capabilities', '#services'], ['Experience', '#experience']]
const portrait = `${import.meta.env.BASE_URL}assets/fayas-profile-`

export function Hero() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const navigation = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    function dismissOutside(event: PointerEvent) {
      if (!navigation.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismissOutside)
    return () => document.removeEventListener('pointerdown', dismissOutside)
  }, [open])

  return <header className="hero-frame" id="top">
    <div className="hero-panel">
      <nav ref={navigation} className="navigation" aria-label="Main navigation"
        onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
        onKeyDown={e => { if (open && e.key === 'Escape') { setOpen(false); menuButton.current?.focus() } }}>
        <a href="#top" className="wordmark" aria-label="Fayas.dev home">
          Fayas<span>.dev</span>
        </a>
        <button ref={menuButton} className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}><span>Menu</span><Icon name={open ? 'close' : 'menu'} /></button>
        <div id="nav-links" className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="contact-nav" href="#contact" onClick={() => setOpen(false)}>Contact <Icon name="northeast" /></a>
        </div>
      </nav>
      <div className="hero-rail"><Icon name="globe" /><span>Kannur, Kerala</span><i /></div>
      <div className="hero-copy">
        <div className="hero-intro">
          <p className="mobile-location"><Icon name="globe" /> Kannur, Kerala</p>
          <h1>Fayas T M<span>.</span></h1>
          <p className="hero-role">Researcher &amp; Software Developer</p>
          <p className="hero-summary">I build mobile and web applications and automate everyday business tasks.</p>
        </div>
        <div className="hero-actions">
          <a className="button primary" href="#work">View selected work <Icon name="down" /></a>
          <a className="resume-link" href={profile.resume} download>Résumé <Icon name="download" /></a>
        </div>
      </div>
      <img className="hero-portrait" src={`${portrait}1000.webp`}
        srcSet={`${portrait}640.webp 640w, ${portrait}1000.webp 1000w, ${portrait}1327.webp 1327w`}
        sizes="(max-width: 640px) 100vw, (max-width: 1600px) 55vw, 860px"
        alt="Fayas T M in profile, wearing black sunglasses" width="1327" height="1186" fetchPriority="high" />
    </div>
  </header>
}
