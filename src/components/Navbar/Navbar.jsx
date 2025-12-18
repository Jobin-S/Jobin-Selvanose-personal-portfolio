import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaGithub, FaLinkedin } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
    const [click, setClick] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const handleClick = () => setClick(!click);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container container">
                <a href="#" className="navbar-logo">
                    JS.
                </a>

                <div className="menu-icon" onClick={handleClick}>
                    {click ? <FaTimes /> : <FaBars />}
                </div>

                <ul className={click ? 'nav-menu active' : 'nav-menu'}>
                    <li className="nav-item">
                        <a href="#hero" className="nav-links" onClick={handleClick}>Home</a>
                    </li>
                    <li className="nav-item">
                        <a href="#about" className="nav-links" onClick={handleClick}>About</a>
                    </li>
                    <li className="nav-item">
                        <a href="#skills" className="nav-links" onClick={handleClick}>Skills</a>
                    </li>
                    <li className="nav-item">
                        <a href="#services" className="nav-links" onClick={handleClick}>Services</a>
                    </li>
                    <li className="nav-item">
                        <a href="#events" className="nav-links" onClick={handleClick}>Events</a>
                    </li>
                    <li className="nav-item">
                        <a href="#projects" className="nav-links" onClick={handleClick}>Projects</a>
                    </li>
                    <li className="nav-item">
                        <a href="#blogs" className="nav-links" onClick={handleClick}>Blogs</a>
                    </li>
                    <li className="nav-item">
                        <a href="#contact" className="nav-links" onClick={handleClick}>Contact</a>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
