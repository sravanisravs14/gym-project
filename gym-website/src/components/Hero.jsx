import React from 'react';
import "./styles/Hero.css";
import heroImg from "../assets/gym-hero.jpg"

const Hero = () => {
  return (
    <section className='hero' id="hero" style={{backgroundImage:`url(${heroImg})`}}>
      <div className='hero-overlay'>
        <div className='hero-content'>
          <h1 className='hero-title'>
            TRANSFORM YOUR <span>BODY</span>& MIND
          </h1>
          <p className='hero-subtitle'>
            unleash your inner strength with <strong>Ironfit Elite </strong> 
             where passion meets power.    
          </p>
          <div className='hero-buttons'>
            <button className='btn-primary'>Join Now</button>
            <button className='btn-secondary'>Explore Programs</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
