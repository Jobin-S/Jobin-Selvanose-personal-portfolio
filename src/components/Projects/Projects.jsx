import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

const projectsData = [
    {
        title: 'Classroom Management System',
        description: 'A comprehensive system to manage classroom activities, students, and resources efficiently.',
        tech: ['MERN Stack', 'Redux', 'Socket.io'],
        github: 'https://github.com/Jobin-S/CLASS-ROOM-MANAGEMENT-SYSTEM',
        demo: '#'
    },
    {
        title: 'YouTube Video Downloader',
        description: 'A tool to download YouTube videos in various formats and qualities.',
        tech: ['Python', 'Flask', 'FFmpeg'],
        github: 'https://github.com/Jobin-S/Youtube-Video-Downloader',
        demo: '#'
    },
    {
        title: 'E-Commerce Shopping Cart',
        description: 'A fully functional shopping cart with product management and checkout features.',
        tech: ['React', 'Context API', 'CSS'],
        github: 'https://github.com/Jobin-S/shopping-cart',
        demo: '#'
    },
    {
        title: 'Todo React App',
        description: 'A clean and intuitive Todo application to manage daily tasks.',
        tech: ['React', 'LocalStorage'],
        github: 'https://github.com/Jobin-S/TODO-REACT-APP',
        demo: '#'
    }
];

const Projects = () => {
    return (
        <section id="projects" className="section projects">
            <div className="container">
                <h2 className="section-title">Featured Projects</h2>

                <div className="projects-grid">
                    {projectsData.map((project, index) => (
                        <div className="project-card" key={index}>
                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-description">{project.description}</p>

                                <div className="project-tech">
                                    {project.tech.map((tech, i) => (
                                        <span key={i} className="tech-tag">{tech}</span>
                                    ))}
                                </div>

                                <div className="project-links">
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                                        <FaGithub /> Code
                                    </a>
                                    {/* <a href={project.demo} className="project-link demo">
                    <FaExternalLinkAlt /> Live Demo
                  </a> */}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="more-projects">
                    <a href="https://github.com/Jobin-S" target="_blank" rel="noopener noreferrer" className="btn btn-outline">View All Projects</a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
