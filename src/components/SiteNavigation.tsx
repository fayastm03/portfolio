const sections = [
  ['Work', '#work'],
  ['Experience', '#experience'],
  ['Skills', '#services'],
  ['Contact', '#contact'],
]

export function SiteNavigation() {
  return <nav className="site-navigation" aria-label="Main navigation">
    <div className="navigation-inner">
      <a href="#top" className="wordmark" aria-label="Fayas.dev home">Fayas<span>.dev</span></a>
      <div className="section-links">
        {sections.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </div>
    </div>
  </nav>
}
