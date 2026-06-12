import v2l from '../../assets/images/feature-04.webp'

function V2LSection() {
  return (
    <section className="v2l-section">
      <div className="v2l-copy">
        <p className="eyebrow">Vehicle-to-Load</p>
        <h2>V2L function</h2>
        <p>
          Vehicle-to-Load capability allows the vehicle's battery to be used as
          a power source for external devices.
        </p>
      </div>
      <img src={v2l} alt="BYD Shark V2L function" />
    </section>
  )
}

export default V2LSection
