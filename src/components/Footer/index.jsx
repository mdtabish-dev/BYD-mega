function Footer() {
  return (
    <footer id="footer" className="footer">
      <section className="subscribe">
        <div>
          <h2>Stay Ahead</h2>
          <p>Get Exclusive Updates on BYD</p>
        </div>
        <form>
          <input type="email" placeholder="Enter your email" aria-label="Email" />
          <button type="submit">Subscribe</button>
        </form>
      </section>
      <section className="footer-links">
        <div>
          <h3>About Us</h3>
          <a href="#top">About BYD</a>
          <a href="#technology">Safety & Technology</a>
          <a href="#top">Sustainability</a>
        </div>
        <div>
          <h3>Vehicles</h3>
          <a href="#top">BYD ATTO 2</a>
          <a href="#top">BYD ATTO 3</a>
          <a href="#top">BYD SEAL</a>
          <a href="#top">BYD SEALION 7</a>
          <a href="#top">BYD SHARK 6</a>
        </div>
        <div>
          <h3>Experience</h3>
          <a href="#top">BYD Locations</a>
          <a href="#top">BYD Charging</a>
          <a href="#top">Savings Calculator</a>
          <a href="#top">Store</a>
          <a href="#top">Contact Us</a>
        </div>
      </section>
      <div className="footer-bottom">
        <strong>Mega Motor Company (Private) Limited</strong>
        <span>©2026 BYD - Mega Motor</span>
      </div>
    </footer>
  )
}

export default Footer
