import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="home-container">
      <div className="hero-copy">
        <span className="eyebrow">Build stronger every day</span>
        <h1>Fuel your <span>next level.</span></h1>
        <p>Premium supplements selected to support your training, recovery, and everyday performance.</p>
        <div className="hero-actions">
          <Link className="primary-button" to="/Product">Shop products</Link>
          <Link className="secondary-button" to="/About">About us</Link>
        </div>
        <div className="hero-stats">
          <div><strong>100%</strong><span>Quality focused</span></div>
          <div><strong>8+</strong><span>Top supplements</span></div>
          <div><strong>24/7</strong><span>Online shopping</span></div>
        </div>
      </div>
      <div className="hero-media">
        <img src="src/assets/home.avif" alt="Athlete training with gym supplements" />
        <span className="floating-badge">TRAIN<br /><strong>SMART</strong></span>
      </div>
    </section>
  )
}
