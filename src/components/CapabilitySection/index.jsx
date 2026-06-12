import camera from '../../assets/images/feature-01.webp'
import cockpit from '../../assets/images/feature-02.webp'
import towing from '../../assets/images/feature-03.webp'

const features = [
  { src: camera, title: '360° Camera' },
  { src: cockpit, title: 'Intelligent cockpit system 15.6" LCD' },
  { src: towing, title: '2,500kg', text: 'of towing' },
]

function CapabilitySection() {
  return (
    <section className="capability-section section-light">
      <div className="section-heading">
        <h2>Next level capability</h2>
      </div>
      <div className="feature-row">
        {features.map((feature) => (
          <article className="feature-card" key={feature.title}>
            <img src={feature.src} alt={feature.title} />
            <h3>{feature.title}</h3>
            {feature.text && <p>{feature.text}</p>}
          </article>
        ))}
      </div>
    </section>
  )
}

export default CapabilitySection
