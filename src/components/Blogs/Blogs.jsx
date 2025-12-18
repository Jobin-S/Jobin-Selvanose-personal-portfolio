import React from 'react';
import { FaExternalLinkAlt } from 'react-icons/fa';
import './Blogs.css';

const blogsData = [
    {
        id: 1,
        title: "Deploy your Node js app into production with Nginx and SSL",
        date: "August 15, 2021",
        summary: "A step-by-step guide to deploying a Node.js application on a VPS using Nginx as a reverse proxy and securing it with SSL via Let's Encrypt.",
        link: "https://jobinselvanose.com/blog/deploy-node-app-nginx-ssl"
    },
    {
        id: 2,
        title: "Top 5 VS Code Extension for Web Developers In 2021",
        date: "July 10, 2021",
        summary: "Boost your productivity with these essential VS Code extensions that every web developer should have in their toolkit.",
        link: "https://jobinselvanose.com/blog/top-vscode-extensions"
    },
    {
        id: 3,
        title: "Understanding React Hooks: A Deep Dive",
        date: "June 25, 2021",
        summary: "Master the power of functional components with this comprehensive guide to React Hooks like useState, useEffect, and custom hooks.",
        link: "#"
    }
];

const Blogs = () => {
    return (
        <section id="blogs" className="section blogs">
            <div className="container">
                <h2 className="section-title">Latest Articles</h2>

                <div className="blogs-grid">
                    {blogsData.map((blog) => (
                        <div key={blog.id} className="blog-card">
                            <div className="blog-content">
                                <span className="blog-date">{blog.date}</span>
                                <h3 className="blog-title">{blog.title}</h3>
                                <p className="blog-summary">{blog.summary}</p>
                                <a href={blog.link} target="_blank" rel="noopener noreferrer" className="read-more">
                                    Read More <FaExternalLinkAlt />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blogs;
