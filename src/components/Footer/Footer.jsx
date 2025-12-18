import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-socials">
                    <a href="https://github.com/Jobin-S" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
                    <a href="https://www.linkedin.com/in/jobin-selvanose" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                    <a href="https://topmate.io/jobin_selvanose" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
                </div>

                <p className="copyright">
                    © {new Date().getFullYear()} Jobin Selvanose. All rights reserved.
                </p>
                <p className="credit">
                    Made with <FaHeart className="heart-icon" /> and Code.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
