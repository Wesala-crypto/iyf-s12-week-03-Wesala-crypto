
function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-content">

        <a href="#home" className="logo">
          CW<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-cta">
          Let's Talk <span>↗</span>
        </a>

      </div>
    </header>
  )
}

export default Navbar
