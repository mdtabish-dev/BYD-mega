import heroVideo from '../../assets/videos/byd-video.webm'

function Hero() {
  return (
    <section id="top" className="hero">
      <video className="hero-media" autoPlay muted loop playsInline>
        <source src={heroVideo} type="video/webm" />
      </video>
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="eyebrow">World's no.1 PHEV brand*</p>
        <h1>SHARK 6</h1>
        <p className="hero-note">*Based on the publicly available sources</p>
        <div id="interest" className="hero-buttons">
          <a href="#footer">Express Your Interest</a>
          <a href="#footer">Test Drive</a>
          <a className="primary" href="#footer">Book Now</a>
        </div>
      </div>
    </section>
  )
}

export default Hero
