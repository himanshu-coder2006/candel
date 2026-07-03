import { navItems } from '../data/restaurantContent'

function SiteHeader({ activeRoute }) {
  return (
    <header className="site-header">
      <a className="brand" href="#home">
        <span className="brand-mark">B</span>
        <span>Burger House</span>
      </a>

      <nav className="nav-links" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a
            className={
              activeRoute === item.route ||
              (activeRoute === 'contact-form' && item.route === 'contact')
                ? 'active'
                : ''
            }
            href={`#${item.route}`}
            key={item.route}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <a className="book-button" href="#contact">Reservation</a>
    </header>
  )
}

export default SiteHeader
