import { restaurantImages } from '../data/restaurantContent'

function ServicePage() {
  return (
    <section className={`story-section inner-page page-view${restaurantImages.menu ? '' : ' no-media'}`} id="service">
      <div className="story-copy">
        <p className="eyebrow">Signature experience</p>
        <h2>Make your night a burger moment</h2>
        <p>
          Order a stacked burger meal, reserve a table, or build a custom combo
          with loaded fries, crunchy sides, and thick shakes.
        </p>
        <a className="primary-button" href="#contact">Contact us</a>
      </div>
      {restaurantImages.menu && <img src={restaurantImages.menu} alt="Burger meal with sides" />}
    </section>
  )
}

export default ServicePage
