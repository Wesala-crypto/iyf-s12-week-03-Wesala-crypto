
function About() {
  return (
    <section id="about" className="about-section section-padding">
      <div className="container">

        <p className="section-label">01 — ABOUT ME</p>

        <div className="about-grid">

          <div className="about-heading">
            <h2>
              Turning ideas into
              <span> digital experiences.</span>
            </h2>
          </div>

          <div className="about-content">
            <p>
              I'm Christopher Wesala, a Frontend Developer passionate
              about building modern, responsive and engaging web
              experiences.
            </p>

            <p>
              I enjoy transforming ideas into functional interfaces
              using clean code, thoughtful design and modern web
              technologies. I'm constantly exploring new tools and
              improving my skills to create better digital products.
            </p>

            <p>
              My goal is to build websites that are not only visually
              appealing but also accessible, intuitive and useful.
            </p>

            <a href="#skills" className="about-link">
              Explore my skills <span>↗</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
