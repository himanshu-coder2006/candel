function CategoryCard({ category, image, index }) {
  return (
    <article className="category-card">
      {image && <img src={image} alt="" />}
      <div>
        <span>{String(index + 1).padStart(2, '0')}</span>
        <h3>{category.title}</h3>
        <p>{category.description}</p>
      </div>
    </article>
  )
}

export default CategoryCard
