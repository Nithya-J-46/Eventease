export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__inner page-container">
        <div className="hero__copy">
          <p className="eyebrow"><span className="eyebrow__spark" aria-hidden="true">✦</span> Make room for memorable</p>
          <h1 id="hero-heading">Discover Amazing Events Near You.</h1>
          <p className="hero__description">From live music and local food to fresh ideas and open-air adventures, find a reason to get out there.</p>
          <a className="button button--primary" href="#events">Explore events <span aria-hidden="true">↗</span></a>
          <div className="hero__social-proof"><span className="avatar-stack" aria-hidden="true"><i>R</i><i>M</i><i>A</i><i>+</i></span><span><strong>Good plans start here</strong><br/>Discover something new this week</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-art__sun"/><div className="hero-art__orbit hero-art__orbit--one"/><div className="hero-art__orbit hero-art__orbit--two"/>
          <div className="hero-ticket">
            <div className="hero-ticket__top"><span className="hero-ticket__icon">♫</span><span className="hero-ticket__live">LIVE NEAR YOU</span><span className="hero-ticket__dots">•••</span></div>
            <div className="hero-ticket__scene"><span className="scene-light scene-light--one"/><span className="scene-light scene-light--two"/><span className="scene-moon"/><span className="scene-hill scene-hill--back"/><span className="scene-hill scene-hill--front"/><span className="scene-equalizer"><i/><i/><i/><i/><i/><i/><i/></span></div>
            <div className="hero-ticket__bottom"><div><strong>Your next great night</strong><small>Music · Food · Community</small></div><span className="ticket-arrow">↗</span></div>
          </div>
          <div className="hero-note hero-note--top"><span>✦</span> Good things happen out there</div><div className="hero-note hero-note--bottom"><span className="hero-note__dot"/> 8 handpicked events <b>·</b> 4 cities</div>
          <div className="hero-art__spark hero-art__spark--one">✳</div><div className="hero-art__spark hero-art__spark--two">✦</div>
        </div>
      </div><div className="hero__wave" aria-hidden="true"/>
    </section>
  )
}