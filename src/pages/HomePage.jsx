import { restaurantImages } from '../data/restaurantContent'

function HomePage({ restaurant }) {
  return (
    <section className="hero-section page-view" id="home">
      <div className="hero-copy">
        <p className="eyebrow">{restaurant.hero.eyebrow}</p>
        <h1>{restaurant.hero.title}</h1>
        <p>{restaurant.hero.description}</p>
        <a className="primary-button" href="#menu">Explore menu</a>
      </div>
      {restaurantImages.hero && (
        <div className="hero-image-frame">
          <img className="hero-image" src={restaurantImages.hero} alt="Premium burger meal on a dark table" />
        </div>
      )}
    </section>
  )
}

export default HomePage
