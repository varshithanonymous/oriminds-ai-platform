import React from 'react';
import './styles.css';

const svgLogo = `
  <svg width="64" height="64" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#667eea"/>
        <stop offset="100%" stop-color="#764ba2"/>
      </linearGradient>
    </defs>
    <circle cx="50" cy="50" r="45" stroke="url(#logoGradient)" stroke-width="6"/>
    <path d="M50 20C35 20 20 35 20 50C20 65 35 80 50 80C65 80 80 65 80 50C80 35 65 20 50 20ZM50 30C58.2843 30 65 36.7157 65 45C65 53.2843 58.2843 60 50 60C41.7157 60 35 53.2843 35 45C35 36.7157 41.7157 30 50 30Z" fill="#f093fb" opacity="0.8"/>
    <circle cx="40" cy="40" r="8" fill="#667eea"/>
    <circle cx="60" cy="60" r="8" fill="#764ba2"/>
    <circle cx="60" cy="40" r="6" fill="#f093fb"/>
    <circle cx="40" cy="60" r="6" fill="#667eea"/>
  </svg>
`;

export default function App() {
  return (
    <main className="app-container">
      <section className="hero-section">
        <div className="hero-content">
          <div className='logo' dangerouslySetInnerHTML={{__html: svgLogo}} />
          <h1 className="hero-title">Oriminds: Pioneering AI Research & Development</h1>
          <p className="hero-subtitle">Your vision, powered by cutting-edge AI innovation for a smarter future.</p>
        </div>
      </section>

      <section className="feature-cards-section">
        <h2 className="section-title">Our Core Focus</h2>
        <div className="card-grid">

          <div className="glass-card animated-card fade-in-up">
            <div className="gradient-border"></div>
            <h3>Comprehensive R&D Projects</h3>
            <p>We specialize in handling all your research and development projects, transforming complex ideas into tangible, impactful solutions. From initial concept to deployment, Oriminds drives innovation with precision.</p>
          </div>

          <div className="glass-card animated-card fade-in-up delay-1">
            <div className="gradient-border"></div>
            <h3>Introducing Infinall.ai</h3>
            <p>Our flagship subproduct, Infinall.ai, redefines intelligence by seamlessly combining two powerful AI models into one unified, hyper-efficient system. Experience unparalleled insights and capabilities across various domains.</p>
          </div>

          <div className="glass-card animated-card fade-in-up delay-2">
            <div className="gradient-border"></div>
            <h3>Synergistic AI Solutions</h3>
            <p>Infinall.ai harnesses the strengths of multiple AI paradigms, delivering robust and adaptable solutions for complex challenges. Unlock new dimensions of artificial intelligence, tailored for your startup's needs.</p>
          </div>

        </div>
        <p className="cta-text fade-in-up delay-3">Explore the future with Oriminds and Infinall.ai.</p>
      </section>

      <footer className="app-footer fade-in-up delay-4">
        <p>&copy; {new Date().getFullYear()} Oriminds. All rights reserved.</p>
      </footer>
    </main>
  );
}
