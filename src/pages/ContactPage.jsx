import SectionHeading from '../components/SectionHeading'
import { restaurantImages } from '../data/restaurantContent'

function ContactPage() {
  return (
    <section className="contact-section inner-page page-view" id="contact">
      <SectionHeading eyebrow="Contact" title="Visit or call Burger House" />
      <div className={`contact-grid${restaurantImages.contact ? '' : ' no-media'}`}>
        {restaurantImages.contact && <img src={restaurantImages.contact} alt="Burger restaurant serving plate" />}
        <div className="contact-card contact-info-card">
          <div>
            <span>Phone</span>
            <strong>+91 99999 99999</strong>
            <p>Call for table booking, party boxes, and same-day pickup.</p>
          </div>
          <div>
            <span>Email</span>
            <strong>hello@burgerhouse.example</strong>
            <p>Send combo requests, bulk orders, and event details.</p>
          </div>
          <div>
            <span>Timing</span>
            <strong>12:00 PM - 11:30 PM</strong>
            <p>Open every day for dine-in, takeaway, and delivery.</p>
          </div>
          <div className="contact-actions">
            <a className="primary-button" href="tel:+919999999999">Call now</a>
            <a className="ghost-button" href="mailto:hello@burgerhouse.example">Email us</a>
            <a className="ghost-button" href="#contact-form">Open contact form</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactPage
