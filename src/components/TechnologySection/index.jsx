import techOne from '../../assets/images/shark-slider-img-2.webp'
import techTwo from '../../assets/images/shark-slider-img-3.webp'
import techThree from '../../assets/images/about-shark-3.webp'
import award from '../../assets/images/car-of-the-year-logo.webp'

const techItems = [
  {
    src: techOne,
    title: 'Electric Hybrid',
    text: "The world's first longitudinal EHS drive assembly.",
  },
  {
    src: techTwo,
    title: 'Innovation',
    text: 'Cell to Chassis technology increases rigidity by 22%.',
  },
  {
    src: techThree,
    title: 'Off-road chassis',
    text: 'Long travel double wishbone suspension stabilises Shark 6 around corners.',
  },
]

function TechnologySection() {
  return (
    <section id="technology" className="technology-section">
      <div className="section-heading">
        <h2>Advanced technical assembly</h2>
      </div>
      <div className="tech-grid">
        {techItems.map((item) => (
          <article className="tech-card" key={item.title}>
            <img src={item.src} alt={item.title} />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
      <div className="brochure-strip">
        <img src={award} alt="Car of the year logo" />
        <a href="#footer">Download Brochure</a>
      </div>
    </section>
  )
}

export default TechnologySection
