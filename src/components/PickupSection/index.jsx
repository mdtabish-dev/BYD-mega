import sharkAngle from '../../assets/images/byd-shark-angle.webp'
import side from '../../assets/images/side.webp'

function PickupSection() {
  return (
    <section id="pickup" className="pickup-section section-light">
      <div className="section-heading">
        <h2>Pakistan's Biggest pickup truck with PHEV technology</h2>
      </div>
      <div className="pickup-visual">
        <img src={sharkAngle} alt="BYD Shark front angle" />
      </div>
      <p className="dimension-copy">
        Overall length 5,457 (mm), Overall width 1,971(mm), Overall height 1,925
        (mm) with a wheel base of 2,920 (mm)
      </p>
      <div className="side-profile">
        <img src={side} alt="BYD Shark side profile" />
      </div>
    </section>
  )
}

export default PickupSection
