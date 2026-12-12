import React, { useState } from 'react'
import { ArrowUpRight, CalendarDays, Check, ChevronRight, Instagram, Mail, MapPin, Menu, Mic2, Phone, Play, Quote, X } from 'lucide-react'

const services = [
  { no: '01', title: 'Talent Management', text: 'Strategy, positioning and career support that moves your talent forward.', icon: '★' },
  { no: '02', title: 'Sound Production', text: 'Premium recording, mixing and original sound crafted for impact.', icon: '◉' },
  { no: '03', title: 'Video Coverage', text: 'Cinematic coverage that captures every moment with clarity and style.', icon: '▶' },
  { no: '04', title: 'Graphic Design', text: 'Distinct visual identities, campaign assets and content that stand out.', icon: '✦' },
  { no: '05', title: 'Event Management', text: 'Imaginative, seamless experiences from first idea to final applause.', icon: '◆' },
]

const projects = [
  { title: 'Afro Pulse Live', type: 'Live Production', image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85' },
  { title: 'The Sound Room', type: 'Podcast & Content', image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Lagos After Dark', type: 'Brand Experience', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85' },
]

function BrandMark({ light = false }) {
  return (
    <img
      className={`brand-image ${light ? 'brand-image-light' : ''}`}
      src="/famzy-media-logo.png"
      alt="Famzy Media — Good Vibes Only"
    />
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [modal, setModal] = useState(null)
  const [sent, setSent] = useState(false)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const submit = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <div className="app">
      <header className="nav">
        <button className="nav-brand" onClick={() => scrollTo('home')} aria-label="Go to Famzy Media homepage">
          <img src="/famzy-media-logo.png" alt="Famzy Media" />
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {['About', 'Services', 'Talent', 'Portfolio', 'Media', 'Contact'].map(item => (
            <button key={item} onClick={() => scrollTo(item.toLowerCase())}>{item}</button>
          ))}
        </nav>
        <button className="nav-cta" onClick={() => setModal('quote')}>Start a project <ArrowUpRight size={17} /></button>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grain" />
          <div className="hero-copy">
            <p className="eyebrow"><span /> Creative media & entertainment</p>
            <h1>Your Vision.<br /><em>Our Creativity.</em></h1>
            <p className="hero-lede">We connect talent, creativity and opportunity—creating stories and experiences that move people.</p>
            <div className="hero-actions">
              <button className="button-primary" onClick={() => scrollTo('portfolio')}>Explore our work <ArrowUpRight size={18} /></button>
              <button className="text-button" onClick={() => setModal('talent')}>Book talent <ChevronRight size={18} /></button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="hero-image">
              <img src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1400&q=90" alt="Live entertainment crowd" />
            </div>
            <div className="floating-note"><span>✦</span><b>Good vibes</b><small>only</small></div>
          </div>
          <div className="hero-footer">
            <span>01</span><div className="hero-progress"><i /></div><span>05</span>
            <div className="hero-services">Talent <b>•</b> Production <b>•</b> Events <b>•</b> Media</div>
          </div>
        </section>

        <div className="ticker" aria-label="Our services">
          <div className="ticker-track">
            {[...Array(2)].flatMap((_, i) => ['Talent Management', 'Podcast', 'Video Coverage', 'Graphic Design', 'Event Management'].map(s => <span key={`${i}${s}`}>{s}<b>✦</b></span>))}
          </div>
        </div>

        <section className="about section" id="about">
          <div className="section-label"><span>01</span> Who we are</div>
          <div className="about-grid">
            <h2>Where ideas become<br /><em>unforgettable experiences.</em></h2>
            <div className="about-copy">
              <p>Famzy Media is a creative media and entertainment company turning ambition into memorable, professionally delivered experiences.</p>
              <p>We work with individuals, entertainers, creators, businesses and organisations to develop talent, build brands and bring bold ideas to life.</p>
              <button className="line-button" onClick={() => scrollTo('services')}>Discover our world <ArrowUpRight size={17} /></button>
            </div>
          </div>
          <div className="stats">
            <div><strong>360°</strong><span>Creative solutions</span></div>
            <div><strong>100%</strong><span>Creative energy</span></div>
            <div><strong>FM</strong><span>Made for impact</span></div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-heading">
            <div><p className="eyebrow dark"><span /> What we do</p><h2>Built for your <em>next big thing.</em></h2></div>
            <p>From the first spark to the final delivery, we bring the people, craft and production together.</p>
          </div>
          <div className="service-list">
            {services.map((service, index) => (
              <button className="service-row" key={service.title} onClick={() => setModal('quote')}>
                <span className="service-no">{service.no}</span>
                <span className="service-icon">{service.icon}</span>
                <strong>{service.title}</strong>
                <p>{service.text}</p>
                <ArrowUpRight className="row-arrow" />
              </button>
            ))}
          </div>
        </section>

        <section className="talent section" id="talent">
          <div className="talent-image">
            <img src="https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1200&q=85" alt="Performer on stage" />
            <div className="talent-stamp">TALENT<br />&<br />AMPLIFY</div>
          </div>
          <div className="talent-copy">
            <p className="eyebrow"><span /> Talent management</p>
            <h2>More than representation.<br /><em>Real momentum.</em></h2>
            <p>We help emerging and established creatives find their voice, sharpen their brand and unlock meaningful opportunities.</p>
            <ul>
              <li><Check size={16} /> Personal brand strategy</li>
              <li><Check size={16} /> Performance & content development</li>
              <li><Check size={16} /> Booking & partnership support</li>
            </ul>
            <button className="button-gold" onClick={() => setModal('talent')}>Meet the talent <ArrowUpRight size={18} /></button>
          </div>
        </section>

        <section className="portfolio section" id="portfolio">
          <div className="section-heading">
            <div><p className="eyebrow dark"><span /> Selected work</p><h2>Ideas with <em>energy.</em></h2></div>
            <button className="line-button" onClick={() => setModal('quote')}>View all projects <ArrowUpRight size={17} /></button>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-image"><img src={project.image} alt={project.title} /><button aria-label={`View ${project.title}`}><ArrowUpRight /></button></div>
                <div className="project-meta"><span>0{index + 1}</span><div><h3>{project.title}</h3><p>{project.type}</p></div></div>
              </article>
            ))}
          </div>
        </section>

        <section className="media section" id="media">
          <div className="media-card">
            <div className="media-art"><Mic2 size={58} /><span>FM</span></div>
            <div className="media-info">
              <p className="eyebrow"><span /> Famzy FM</p>
              <h2>The conversations.<br /><em>The culture. The vibe.</em></h2>
              <p>Fresh perspectives from creatives, entrepreneurs and culture shapers—streamed in good company.</p>
              <button className="play-button"><span><Play fill="currentColor" size={16} /></span> Listen to our latest episode</button>
            </div>
            <div className="episode"><span>Latest episode</span><strong>E004</strong><small>Creative Energy</small></div>
          </div>
        </section>

        <section className="quote-section" id="contact">
          <Quote size={34} />
          <h2>Let’s create something<br /><em>worth remembering.</em></h2>
          <button className="button-gold" onClick={() => setModal('quote')}>Start a conversation <ArrowUpRight size={18} /></button>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <BrandMark />
          <div className="footer-contact">
            <p className="footer-title">Find us</p>
            <a href="https://maps.google.com/?q=7+Idowu+Dabiri+Road+Beside+Blenco+Supermarket+Sangotedo+Ajah+Lagos" target="_blank" rel="noreferrer"><MapPin /> No 7 Idowu Dabiri Road Beside Blenco Supermarket, Sangotedo Ajah, Lagos</a>
            <a href="tel:+2349090046354"><Phone /> +234 909 004 6354</a>
            <a href="mailto:famezymedia@gmail.com"><Mail /> famezymedia@gmail.com</a>
            <a href="https://instagram.com/famousakio" target="_blank" rel="noreferrer"><Instagram /> @famousakio</a>
          </div>
          <div className="footer-links">
            <p className="footer-title">Explore</p>
            {['About', 'Services', 'Talent', 'Portfolio', 'Media'].map(item => <button key={item} onClick={() => scrollTo(item.toLowerCase())}>{item}</button>)}
          </div>
          <div className="footer-cta">
            <p className="footer-title">Stay in the loop</p>
            <p>New work, fresh talent and good vibes.</p>
            <form onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
              <input type="email" placeholder="Email address" aria-label="Email address" required />
              <button aria-label="Subscribe"><ArrowUpRight /></button>
            </form>
          </div>
        </div>
        <div className="footer-bottom"><span>© 2026 Famzy Media</span><span>Good Vibes Only.</span><button onClick={() => scrollTo('home')}>Back to top ↑</button></div>
      </footer>

      {modal && (
        <div className="modal-backdrop" onMouseDown={() => setModal(null)}>
          <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModal(null)}><X /></button>
            {sent ? (
              <div className="success"><div><Check /></div><p className="eyebrow dark"><span /> Message received</p><h2>We’re on it.</h2><p>Thanks for reaching out. The Famzy team will get back to you shortly.</p><button className="button-primary" onClick={() => { setModal(null); setSent(false) }}>Done</button></div>
            ) : (
              <>
                <p className="eyebrow dark"><span /> {modal === 'talent' ? 'Talent booking' : 'Project enquiry'}</p>
                <h2>{modal === 'talent' ? 'Book something great.' : 'Tell us your vision.'}</h2>
                <form onSubmit={submit}>
                  <div className="form-row"><label>Name<input required placeholder="Your name" /></label><label>Email<input required type="email" placeholder="you@example.com" /></label></div>
                  <label>What can we help with?<select defaultValue=""><option value="" disabled>Select a service</option><option>Talent Management</option><option>Sound Production</option><option>Video Coverage</option><option>Graphic Design</option><option>Event Management</option><option>Talent Booking</option></select></label>
                  <label>Tell us more<textarea rows="4" placeholder="A little about your project, date or idea..." /></label>
                  <button className="button-primary" type="submit">Send enquiry <ArrowUpRight size={18} /></button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
