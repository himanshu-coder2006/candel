function SectionHeading({ eyebrow, title, light = false }) {
  return (
    <div className={light ? 'section-heading light' : 'section-heading'}>
      <p>{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  )
}

export default SectionHeading
