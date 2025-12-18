import React from 'react';
import { FaCode, FaChalkboardTeacher, FaMicrophoneAlt } from 'react-icons/fa';
import './Services.css';

const servicesData = [
    {
        icon: <FaCode />,
        title: 'Full Stack Development',
        description: 'Building scalable, high-performance web applications using the MERN Stack and .NET ecosystem. From concept to deployment, I ensure robust architecture and clean code.'
    },
    {
        icon: <FaChalkboardTeacher />,
        title: 'Technical Mentorship',
        description: 'Guiding aspiring developers through their coding journey. I provide personalized roadmap, code reviews, and hands-on sessions to help you master MERN or .NET.'
    },
    {
        icon: <FaMicrophoneAlt />,
        title: 'Public Speaking',
        description: 'Sharing knowledge and insights at tech conferences and meetups. I love breaking down complex technical concepts into engaging and understandable sessions.'
    }
];

const Services = () => {
    return (
        <section id="services" className="section services">
            <div className="container">
                <h2 className="section-title">What I Do</h2>

                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <div className="service-card" key={index}>
                            <div className="service-icon">{service.icon}</div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-description">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
