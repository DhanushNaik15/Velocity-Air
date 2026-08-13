import React from 'react';
import './Footer.css'; // Make sure to link the CSS!

const Footer = () => {
    return (
        <footer className="velocity-footer">
            <div className="footer-content">
                
                {/* Brand Section */}
                <div className="footer-brand">
                    <h2>Velocity Air</h2>
                    <p>The future of private aviation. Seamless, global, and exceptionally yours.</p>
                </div>

                {/* Quick Links */}
                <div className="footer-links">
                    <h3>Explore</h3>
                    <ul>
                        <li><a href="/">Our Fleet</a></li>
                        <li><a href="/">Empty Leg Flights</a></li>
                        <li><a href="/">Jet Card Membership</a></li>
                        <li><a href="/">Corporate Travel</a></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div className="footer-contact">
                    <h3>Concierge</h3>
                    <p>📞 +1 (800) 555-JETS</p>
                    <p>✉️ charter@velocityair.com</p>
                    <p>📍 100 Aviation Blvd, New York, NY</p>
                </div>
            </div>

            {/* Bottom Legal Bar */}
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Velocity Air. All rights reserved.</p>
                <div className="footer-legal">
                    <a href="/">Privacy Policy</a>
                    <a href="/">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;