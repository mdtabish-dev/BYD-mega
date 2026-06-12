import angle from '../../assets/images/angle.webp'
import back from '../../assets/images/back.webp'

function OffroadSection() {
  return (
    <section className="split-section dark-section">
      <div className="split-copy">
        <p className="eyebrow">Super Dual Mode</p>
        <h2>PHEV with Super Dual Mode Off-Road Platform</h2>
        <ul className="range-list">
          <li>Electric range of NEDC 100 KMs</li>
          <li>60L of fuel tank for the ICE engine</li>
          <li>Combined range of 800 KMs</li>
        </ul>
        <p>
          The Super Dual Mode Off-Road Platform, developed by BYD, is a
          specialised off-road plug-in hybrid platform. It combines a ladder
          frame chassis, an off-road hybrid architecture, and a high-performance
          chassis to deliver a balance of power, safety, and energy efficiency.
        </p>
      </div>
      <div className="split-image">
        <img src={angle} alt="BYD Shark on off-road terrain" />
      </div>
      <div className="split-image">
        <img src={back} alt="BYD Shark rear on terrain" />
      </div>
      <div className="split-copy">
        <p className="eyebrow">All-wheel drive</p>
        <h2>AWD with Offroad Capability</h2>
        <p>
          Drivetrain modes such as Mud, Snow and Sand provide complete authority
          over all terrain. Approach, departure and ramp-over angles, 230mm
          ground clearance and 700mm wading depth make the Shark 6 PHEV ready
          for off-roading.
        </p>
        <p>
          Tow your world with Shark 6 PHEV, delivering 2,500 kg of pure power
          for camping, caravanning, or boating adventures.
        </p>
      </div>
    </section>
  )
}

export default OffroadSection
