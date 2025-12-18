import React from 'react';
import './Events.css';

const eventsData = [
    {
        id: 1,
        title: "MERN Stack Masterclass",
        date: "November 2025",
        location: "Tech Hub, Kochi",
        description: "Conducted a hands-on workshop on building scalable applications using the MERN stack for over 50 participants."
    },
    {
        id: 2,
        title: ".NET Core for Beginners",
        date: "October 2025",
        location: "Online Webinar",
        description: "Led an interactive session introducing .NET Core fundamentals and building RESTful APIs."
    },
    {
        id: 3,
        title: "The Future of Web Development",
        date: "September 2025",
        location: "Developer Meetup, Bangalore",
        description: "Keynote speaker discussing emerging trends in web development, including AI integration and serverless architectures."
    }
];

const Events = () => {
    return (
        <section id="events" className="section events">
            <div className="container">
                <h2 className="section-title">Public Speaking & Events</h2>
                <div className="events-timeline">
                    {eventsData.map((event) => (
                        <div key={event.id} className="event-item">
                            <div className="event-content">
                                <span className="event-date">{event.date}</span>
                                <h3 className="event-title">{event.title}</h3>
                                <p className="event-location">{event.location}</p>
                                <p className="event-description">{event.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Events;
