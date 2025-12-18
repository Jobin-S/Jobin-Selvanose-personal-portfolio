import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
    return (
        <section id="hero" className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <p className="hero-subtitle">HELLO, I'M</p>
                    <h1 className="hero-title">
                        JOBIN <span className="highlight">SELVANOSE</span>
                    </h1>
                    <h2 className="hero-role">Lead Software Engineer & Tech Enthusiast</h2>
                    <p className="hero-description">
                        Expertise in MERN Stack & .NET. Transforming ideas into high-quality digital reality.
                        Passionate about coding, mentoring, and public speaking.
                    </p>

                    <div className="hero-socials">
                        <a href="https://github.com/Jobin-S" target="_blank" rel="noopener noreferrer" className="social-icon">
                            <FaGithub />
                        </a>
                        <a href="https://www.linkedin.com/in/jobin-selvanose" target="_blank" rel="noopener noreferrer" className="social-icon">
                            <FaLinkedin />
                        </a>
                        <a href="https://topmate.io/jobin_selvanose" target="_blank" rel="noopener noreferrer" className="social-icon">
                            {/* Using Twitter icon as placeholder or generic link if Topmate icon not available, or just text */}
                            <span style={{ fontSize: '12px', fontWeight: 'bold' }}>T</span>
                        </a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                            <FaInstagram />
                        </a>
                    </div>

                    <div className="hero-btns">
                        <a href="https://drive.google.com/file/d/1R4AqiKsefKGEXqV5hkBDFaN3XrB3e5Sw/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Resume</a>
                        <a href="#projects" className="btn btn-outline">View My Work</a>
                        <a href="#contact" className="btn btn-outline">Contact Me</a>
                    </div>
                </div>

                <div className="hero-visual">
                    {/* Placeholder for a 3D element or Image. Using a CSS shape for now */}
                    <div className="visual-circle"></div>
                    <div className="visual-circle-2"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
