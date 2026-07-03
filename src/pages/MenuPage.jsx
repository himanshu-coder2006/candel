import CategoryCard from '../components/CategoryCard'
import SectionHeading from '../components/SectionHeading'
import { restaurantImages } from '../data/restaurantContent'

function MenuPage({ restaurant }) {
  return (
    <section className="category-section inner-page page-view" id="menu">
      <SectionHeading eyebrow="Menu" title="Choose your burger" />

      <div className="category-grid">
        {restaurant.categories.map((category, index) => (
          <CategoryCard
            category={category}
            image={index === 1 ? undefined : index === 0 ? restaurantImages.menu : restaurantImages.contact}
            index={index}
            key={category.title}
          />
        ))}
      </div>
    </section>
  )
}

export default MenuPage
