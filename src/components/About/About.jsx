import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section about">
            <div className="container">
                <h2 className="section-title">About Me</h2>

                <div className="about-content">
                    <div className="about-text">
                        <h3>Who I Am</h3>
                        <p>
                            I am <strong>Jobin Selvanose</strong>, a passionate Lead Software Engineer with deep expertise in
                            <strong> MERN Stack</strong> and <strong>.NET</strong> technologies. My journey in tech is defined by a relentless curiosity
                            and a drive to build scalable, high-performance web applications.
                        </p>
                        <p>
                            As a self-taught developer, I believe in the power of continuous learning. I don't just write code;
                            I share knowledge through <strong>public speaking</strong>, mentoring aspiring developers, and contributing to the community.
                        </p>
                        <p>
                            When I'm not architecting software solutions, you can find me exploring new technologies,
                            optimizing developer workflows, or sharing insights on the latest trends in web development.
                        </p>

                        <div className="about-stats">
                            <div className="stat-item">
                                <span className="stat-number">5+</span>
                                <span className="stat-label">Years Exp.</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">50+</span>
                                <span className="stat-label">Projects</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">100+</span>
                                <span className="stat-label">Students Mentored</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
