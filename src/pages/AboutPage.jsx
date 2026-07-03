import SectionHeading from '../components/SectionHeading'

function AboutPage({ restaurant }) {
  return (
    <section className="feature-band inner-page page-view" id="about">
      <SectionHeading eyebrow="Why guests return" title="Burgers made fresh" light />
      <div className="feature-grid">
        {restaurant.features.map((feature, index) => (
          <article className="feature-card" key={feature}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{feature}</h3>
            <p>Fresh buns, hot patties, crisp toppings, and sauces built for bold flavor.</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default AboutPage
