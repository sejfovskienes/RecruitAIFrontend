import React, { useEffect, useState } from "react";
import "./Hero.css";
import logo from "../../assets/logo.png";

const Hero: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
        <div className="navbar__logo">
        <img src={logo} style={{height: 2 + 'em'}} alt="RecruitAI Logo" className="navbar__logo-img"/>
        </div>

        <ul className="navbar__links">
          <li><a href="#" className="navbar__link">Product</a></li>
          <li><a href="#" className="navbar__link">Solutions</a></li>
          <li><a href="#" className="navbar__link">Pricing</a></li>
          <li><a href="#" className="navbar__link">About</a></li>
        </ul>

        <button className="navbar__cta">
          <span className="navbar__cta-text">Get Started</span>
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="hero">
        {/* Background noise texture overlay */}
        <div className="hero__noise" />

        <div className="hero__content">
          {/* Eyebrow label */}
          <p className="hero__eyebrow">We change the screening process</p>

          {/* Main heading */}
          <h1 className="hero__heading">
            <span className="hero__heading--white">Simple, Effective</span>
            <span className="hero__heading--gradient">Innovative</span>
          </h1>

          {/* Decorative line */}
          <div className="hero__divider" />

          {/* Subtext */}
          <p className="hero__sub">
            Streamline candidate evaluation with AI-powered tools built for modern hiring teams.
          </p>

          {/* CTA row */}
          <div className="hero__actions">
            <button className="hero__btn hero__btn--primary">
              Start for free
            </button>
            <button className="hero__btn hero__btn--ghost">
              Watch demo <span className="hero__btn-arrow">→</span>
            </button>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="hero__fade-bottom" />
      </section>
    </>
  );
};

export default Hero;