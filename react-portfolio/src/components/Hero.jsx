
function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-content">

        <div className="hero-text">
          <p className="hero-greeting">
            <span></span> AVAILABLE FOR OPPORTUNITIES
          </p>

          <h1>
            Hi, I'm <span>Christopher.</span>
            <br />
            I build digital
            <br />
            experiences.
          </h1>

          <p className="hero-description">
            I'm a Frontend Developer passionate about creating
            modern, responsive and user-friendly websites.
            I enjoy turning ideas into functional digital experiences
            through clean code and thoughtful design.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">
              Explore My Work ↗
            </a>

            <a href="#contact" className="btn-secondary">
              Get In Touch
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/Wesala-crypto" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>

            <span>·</span>

            <a href="mailto:wesalachris@gmail.com">
              Email ↗
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <span className="code-label">MY APPROACH</span>
            <div className="code-symbol">{'{ }'}</div>
            <h3>Design. Develop. Deliver.</h3>
            <p>Turning creative ideas into meaningful digital experiences.</p>
            <div className="hero-card-line"></div>
            <span className="code-status">● BUILDING THE FUTURE</span>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
