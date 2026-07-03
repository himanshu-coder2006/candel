import MenuOrderCard from '../components/MenuOrderCard'
import SectionHeading from '../components/SectionHeading'
import { restaurantImages } from '../data/restaurantContent'

function OrderPage({ restaurant, source }) {
  return (
    <section className="order-section inner-page page-view" id="order">
      <SectionHeading eyebrow="Food order" title="Order your favourites" light />

      <div className={`order-layout${restaurantImages.menu ? '' : ' no-media'}`}>
        {restaurantImages.menu && <img src={restaurantImages.menu} alt="Burger combo with fries and sides" />}
        <MenuOrderCard menu={restaurant.menu} source={source} />
      </div>
    </section>
  )
}

export default OrderPage
