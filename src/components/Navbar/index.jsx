function Navbar() {
  return (
    <header className="navbar">
      <a className="brand" href="#top" aria-label="BYD Mega home">
        BYD
      </a>
      <nav className="nav-links" aria-label="Primary navigation">
        <a href="#pickup">About</a>
        <a href="#gallery">Vehicles</a>
        <a href="#technology">Technology</a>
        <a href="#footer">Experience</a>
        <a href="#footer">MMC Care</a>
      </nav>
      <div className="nav-actions">
        <a href="#interest">Login</a>
        <a className="dealer-link" href="#interest">Dealership Application</a>
      </div>
    </header>
  )
}

export default Navbar
