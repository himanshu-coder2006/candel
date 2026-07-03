const quickLinks = [
  [
    { label: 'Menu', href: '#menu' },
    { label: 'About', href: '#about' },
    { label: 'Service', href: '#service' },
    { label: 'Contact', href: '#contact' },
  ],
  [
    { label: 'Order', href: '#order' },
    { label: 'Contact Form', href: '#contact-form' },
    { label: 'Reservations', href: '#contact' },
    { label: 'Combo Meals', href: '#menu' },
  ],
]

const socialLinks = ['Fb', 'X', 'Ig', 'Yt', 'In']

function SiteFooter() {
  function handleSubscribe(event) {
    event.preventDefault()
  }

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand-block">
          <a className="footer-logo" href="#home">BURGER HOUSE</a>
          <p className="footer-brand-copy">
            Smash burgers, loaded fries, cold shakes, and warm service for
            everyday cravings and late-night plans.
          </p>

          <form className="footer-subscribe" onSubmit={handleSubscribe}>
            <label htmlFor="footer-email">Subscribe for latest updates</label>
            <div>
              <input id="footer-email" placeholder="Enter your email address" type="email" />
              <button type="submit">Subscribe</button>
            </div>
          </form>

          <div className="footer-contact-grid">
            <div>
              <span>For bookings contact</span>
              <a href="tel:+91800111825">+91 800-111-825</a>
            </div>
            <div>
              <span>Reservations</span>
              <a href="mailto:reservations@burgerhouse.example">reservations@burgerhouse.example</a>
            </div>
            <div>
              <span>Customer support</span>
              <a href="mailto:contact@burgerhouse.example">contact@burgerhouse.example</a>
            </div>
            <div>
              <span>Feedback</span>
              <a href="mailto:feedback@hush.example">feedback@hush.example</a>
            </div>
          </div>
        </div>

        <div className="footer-links-block">
          <p>Quick links</p>
          <div className="footer-links-grid">
            {quickLinks.map((column) => (
              <div key={column.map((link) => link.label).join('-')}>
                {column.map((link) => (
                  <a href={link.href} key={link.label}>{link.label}</a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="footer-social-block">
          <p>Connect with us</p>
          <div className="footer-socials">
            {socialLinks.map((social) => (
              <a aria-label={social} href="#contact" key={social}>{social}</a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>2026 Burger House</span>
        <span>Hot patties daily. Bookings recommended.</span>
      </div>
    </footer>
  )
}

export default SiteFooter
