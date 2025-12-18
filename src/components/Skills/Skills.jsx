
import React from 'react';
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaDatabase, FaGitAlt } from 'react-icons/fa';
import { SiMongodb, SiExpress, SiDotnet, SiRedux, SiTypescript } from 'react-icons/si';
import './Skills.css';

const skillsData = [
    { name: 'MERN Stack', icon: <FaReact />, category: 'Core' },
    { name: '.NET Core', icon: <SiDotnet />, category: 'Core' },
    { name: 'React', icon: <FaReact />, category: 'Frontend' },
    { name: 'Node.js', icon: <FaNodeJs />, category: 'Backend' },
    { name: 'MongoDB', icon: <SiMongodb />, category: 'Database' },
    { name: 'C#', icon: <SiDotnet />, category: 'Language' },
    { name: 'Express', icon: <SiExpress />, category: 'Backend' },
    { name: 'TypeScript', icon: <SiTypescript />, category: 'Language' },
    { name: 'JavaScript', icon: <FaJs />, category: 'Language' },
    { name: 'Redux', icon: <SiRedux />, category: 'State Management' },
    { name: 'SQL', icon: <FaDatabase />, category: 'Database' },
    { name: 'Git', icon: <FaGitAlt />, category: 'Tool' },
];

const Skills = () => {
    return (
        <section id="skills" className="section skills">
            <div className="container">
                <h2 className="section-title">Skills & Expertise</h2>

                <div className="skills-grid">
                    {skillsData.map((skill, index) => (
                        <div className="skill-card" key={index}>
                            <div className="skill-icon">{skill.icon}</div>
                            <p className="skill-name">{skill.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
