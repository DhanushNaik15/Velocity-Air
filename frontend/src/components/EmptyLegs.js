import React from 'react';
import './EmptyLegs.css';

const EmptyLegs = () => {
    return (
        <section className="empty-legs-section">
            <div className="empty-legs-container">
                {/* Left Side: Content */}
                <div className="empty-legs-text">
                    <h2>Great Deals on Empty Legs with Velocity Air</h2>
                    <p>
                       Empty Legs offer great deals on private jet flights if you happen to be going where we’re flying that day. It's also a great way to try private jet travel at a much lower cost than normal – perhaps getting a group of friends together for a truly exceptional travel experience. Download the JetSteals app to get notifications of our current empty legs at very affordable rates.
                    </p>
					<div className="flight-path-diagram">
					        <img src="/images/flight-path-map.png" alt="Empty Leg Flight Path" />
					    </div>
                    <a href="/about-empty-legs" className="link-text">What is an Empty Leg?</a>
                </div>

                {/* Right Side: CTA Card */}
                <div className="cta-card">
                    <img src="/images/jet-interior.jpg" alt="Jet Interior" />
                    <div className="cta-overlay">
                        <h3>Empty Leg Not Available Right Now</h3>
                        <p>Get in touch with our experts to know more</p>
                        <button className="gold-btn">Get in Touch</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EmptyLegs;