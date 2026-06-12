import front from '../../assets/images/front.webp'

function SafetySection() {
  return (
    <section className="safety-section">
      <img src={front} alt="BYD Shark front view" />
      <div className="safety-panel">
        <p className="eyebrow">Safe & Secure</p>
        <h2>Protection for every drive</h2>
        <p>
          Child presence detection, 7 SRS airbags, ISOFIX child restraint
          anchorage points, Automatic Emergency Braking, Lane Departure Warning,
          Lane Departure Prevention, Emergency Lane Keeping Assist, collision
          warnings, and Blind Spot Detection.
        </p>
      </div>
    </section>
  )
}

export default SafetySection
