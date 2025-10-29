import { Icon } from "@iconify/react";

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-grid">
        <div className="hero-content">
          <p className="hero-greeting">Hi I am</p>
          <p className="hero-name">Fawzi Sayed</p>
          <h1 className="hero-title">
            FRONTEND
            <br />
            DEVELOPER
          </h1>
          <p className="hero-description">
            Lorem ipsum dolor sit amet consectetur. Tristique amet sed massa
            nibh lectus netus in. Aliquet donec morbi convallis pretium
          </p>
          <button className="hero-cta">Hire Me</button>
        </div>

        <div className="hero-image-container">
          <div className="hero-avatar">
            <img
              src="/images/avatar1.png"
              alt="Fawzi Sayed"
            />
          </div>

          <div className="hero-social">
            <a href="#" className="social-icon">
              <Icon icon="mdi:facebook" />
            </a>
            <a href="#" className="social-icon">
              <Icon icon="mdi:github" />
            </a>
            <a href="#" className="social-icon">
              <Icon icon="mdi:instagram" />
            </a>
            <a href="#" className="social-icon">
              <Icon icon="mdi:linkedin" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
