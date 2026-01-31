import './Hero.css'
import webimg from "../assest/BackGround_Image2.png";

const Hero = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero">
      <div className="hero-left">
        <div id="comp-m77g53i414" className="comp-m77g53i414 YzqVVZ wixui-column-strip__column">
          {/* <div id="bgLayers_comp-m77g53i414" data-hook="bgLayers" data-motion-part="BG_LAYER comp-m77g53i414" className="MW5IWV">
            <div data-testid="colorUnderlay" className="LWbAav Kv1aVt"></div>
            <div id="bgMedia_comp-m77g53i414" data-motion-part="BG_MEDIA comp-m77g53i414" className="VgO9Yg"></div>
          </div> */}
          <div data-mesh-id="comp-m77g53i414inlineContent" data-testid="inline-content" className="">
            <div data-mesh-id="comp-m77g53i414inlineContent-gridContainer" data-testid="mesh-container-content">
            <div id="comp-m77gk4le" className="Z_l5lU ku3DBC zQ9jDz qvSjx3 Vq6kJx comp-m77gk4le wixui-rich-text" data-testid="richTextElement">
              <h1 className="font_0 wixui-rich-text__text" style={{ fontSize: '51px', textAlign: 'center' }}>
                <span style={{ fontSize: '51px' }} className="wixui-rich-text__text">
                  <span style={{ fontWeight: 'normal' }} className="wixui-rich-text__text">
                    <span style={{ fontFamily: 'helvetica-w01-roman,sans-serif' }} className="wixui-rich-text__text">
                      <span className="color_45 wixui-rich-text__text">Clear Analytics Confident Business Decisions</span>
                    </span>
                  </span>
                </span>
              </h1>
            </div>
            <div id="comp-m77gm478" className="Z_l5lU ku3DBC zQ9jDz qvSjx3 Vq6kJx comp-m77gm478 wixui-rich-text" data-testid="richTextElement">
              <p className="font_7 wixui-rich-text__text" style={{ fontSize: '13px', textAlign: 'center' }}>
                <span style={{ fontSize: '13px' }} className="wixui-rich-text__text">
                  <span style={{ fontWeight: 'normal' }} className="wixui-rich-text__text">
                    <span style={{ fontFamily: 'helvetica-w01-light,sans-serif' }} className="wixui-rich-text__text">
                      Analytics & Automation To Make Faster And Smarter Decisions.
                    </span>
                  </span>
                </span>
              </p>
            </div>
            <div className="hero-button-wrapper" id="comp-m78sutaa" aria-disabled="false">
              <a 
                data-testid="linkElement" 
                data-anchor="anchors-mica558p" 
                href="#contact" 
                target="_self" 
                className="hero-button PlZyDq" 
                aria-disabled="false" 
                aria-label="Get Started"
                onClick={(e) => { e.preventDefault(); scrollToContact(); }}
              >
                <span className="l7_2fn wixui-button__label">Get Started</span>
              </a>
            </div>
          </div>
        </div>
        </div>
      </div>
      <div className="hero-right">
        <img 
          src={webimg} 
          alt="Image by Johannes Groll"
          className="hero-image"
          style={{objectFit: 'cover', objectPosition: '50% 50%' }}
          // style={{ width: '915px', height: '581px', objectFit: 'cover', objectPosition: '50% 50%' }}
          // width="593"
          // height="581"
          data-ssr-src-done="true"
          fetchPriority="high"
        />
      </div>
    </section>
  )
}

export default Hero
