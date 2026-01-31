import './About.css'

const About = () => {
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services')
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="about" className="about comp-m77g53i615 wixui-section">
      <div className="about-horizontal-line comp-m77h2jjl"></div>
      <section className="about-column-strip comp-m77g53i74 CohWsy wixui-column-strip">
        <div className="about-columns V5AUxf">
          <div className="about-left-column comp-m77g53i912 YzqVVZ wixui-column-strip__column">
            <div className="about-image-container">
              <img 
                src="https://static.wixstatic.com/media/nsplsh_886cc504fcb5443081e837188451f93b~mv2.jpg/v1/fill/w_1512,h_1932,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/nsplsh_886cc504fcb5443081e837188451f93b~mv2.jpg" 
                alt="Image by AltumCode" 
                className="about-image"
                style={{ width: '756px', height: '966px', objectFit: 'cover', objectPosition: '50% 50%' }}
                width="490"
                height="966"
                data-ssr-src-done="true"
                fetchPriority="high"
              />
            </div>
          </div>
          <div className="about-right-column comp-m77g53i710 YzqVVZ wixui-column-strip__column">
            <div className="about-content-wrapper">
              <p className="about-subtitle font_8 wixui-rich-text__text">
                <span className="color_11 wixui-rich-text__text">Data Meets Direction!</span>
              </p>
              <h2 className="about-heading font_2 wixui-rich-text__text">
                <span className="color_11 wixui-rich-text__text">What We Bring</span>
              </h2>
              <div className="about-text-content">
                <p className="about-text font_8 wixui-rich-text__text">
                  <span className="color_11 wixui-rich-text__text">
                    At DATAPATH4U, we help businesses turn data into clarity, confidence, and action. Our focus is on building practical analytics and automation solutions that solve real operational problems—not just dashboards that look good.
                  </span>
                </p>
                <p className="about-text font_8 wixui-rich-text__text">
                  <span className="color_11 wixui-rich-text__text">
                    We start by understanding how your business actually works: your processes, challenges, and goals. From there, we design data solutions that deliver intelligent automation, actionable insights, and measurable impact. Whether it’s performance reporting, operational analytics, or forecasting, predictive modeling, financial modeling, and machine learning–driven insights, our solutions are built to scale with your business.Technology should simplify decision-making, not complicate it. That’s why we focus on clarity, usability, and results—so leaders can make informed decisions faster and with confidence.
                  </span>
                </p>
              </div>
              <div className="about-button-wrapper">
                <a 
                  href="#services" 
                  className="about-cta uDW_Qe wixui-button PlZyDq"
                  onClick={(e) => { e.preventDefault(); scrollToServices(); }}
                  aria-label="Discover More"
                >
                  <span className="l7_2fn wixui-button__label">Discover More</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="about-horizontal-line comp-m77g53ia"></div>
    </section>
  )
}

export default About
