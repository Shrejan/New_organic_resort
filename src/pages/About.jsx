import './About.css';
import { Analytics } from '@vercel/analytics/react';

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero"> 
        <Analytics />
        <div className="about-container">
          <h1>About Organic Resort</h1>
          <p>Discover Our Commitment to Sustainability and Excellence</p>
        </div>
      </section>

      <section className="about-content">
        <div className="about-container">
          <div className="about-section">
            <h2>Our Story</h2>
            <p>
              Founded in 2015, Organic Resort has been a pioneer in sustainable luxury hospitality. 
              Our journey began with a simple vision: to create a haven where guests can experience 
              the beauty of nature without compromising on comfort and elegance.
            </p>
            <p>
              We believe that luxury and sustainability go hand in hand. Every decision we make, 
              from construction materials to daily operations, reflects our commitment to preserving 
              the environment for future generations.
            </p>
          </div>

          <div className="about-section">
            <h2>Our Vision</h2>
            <p>
              To be the world's leading eco-conscious luxury resort brand, setting new standards 
              for sustainable hospitality. We envision a future where every guest stays with us 
              knowing they've made a positive impact on the planet.
            </p>
          </div>

          <div className="about-section">
            <h2>Our Mission</h2>
            <p>
              Our mission is to provide exceptional hospitality experiences while:
            </p>
            <ul>
              <li>Protecting and preserving natural ecosystems</li>
              <li>Supporting local communities and businesses</li>
              <li>Minimizing our carbon footprint through renewable energy</li>
              <li>Promoting organic and sustainable practices</li>
              <li>Educating guests about environmental conservation</li>
            </ul>
          </div>

          <div className="values-section">
            <h2>Our Core Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <h3>Sustainability</h3>
                <p>We prioritize eco-friendly practices in everything we do.</p>
              </div>
              <div className="value-card">
                <h3>Quality</h3>
                <p>Excellence in service and facilities is our commitment.</p>
              </div>
              <div className="value-card">
                <h3>Community</h3>
                <p>Supporting and uplifting local communities matters to us.</p>
              </div>
              <div className="value-card">
                <h3>Innovation</h3>
                <p>We continuously seek better ways to protect our environment.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
