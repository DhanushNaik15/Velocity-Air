import React, { useState } from 'react';
import './FleetSlider.css';

const fleetData = [
    {
        id: 1,
        category: 'Light Jet',
        capacity: '4-6 passengers',
        amenities: 'Efficient, perfect for short regional trips.',
        range: '1,500 miles',
        speed: '400 mph',
        image: '/images/light-jet-bg.jpg', 
        thumb: '/images/light-jet-thumb.png' // This path is now correct in your data
    },
    {
        id: 2,
        category: 'MidSize Jet',
        capacity: '7-9 passengers',
        amenities: 'Spacious cabin, enclosed lavatory, hot catering.',
        range: '2,500 miles',
        speed: '450 mph',
        image: '/images/mid-jet-bg.jpg',
        thumb: '/images/mid-jet-thumb.png'
    },
    {
        id: 3,
        category: 'Super MidSize Jet',
        capacity: '8-10 passengers',
        amenities: 'Luxurious, with room for passengers and baggage.',
        range: '3,400 - 3,600 miles',
        speed: '490-590 mph',
        image: '/images/super-mid-bg.jpg', 
        thumb: '/images/super-mid-thumb.png'
    },
    {
        id: 4,
        category: 'Large Jet',
        capacity: '10-14 passengers',
        amenities: 'Stand-up cabin, flight attendant, full galley.',
        range: '4,000+ miles',
        speed: '550 mph',
        image: '/images/large-jet-bg.jpg',
        thumb: '/images/large-jet-thumb.png'
    }
];

const FleetSlider = () => {
    const [activeIndex, setActiveIndex] = useState(2);
    const currentJet = fleetData[activeIndex];

    return (
        <div 
            className="fleet-showcase"
            style={{ backgroundImage: `url(${currentJet.image})` }}
        >
            <div className="fleet-specs">
                <h3>{currentJet.category}</h3>
                <ul>
                    <li><strong>Capacity:</strong> {currentJet.capacity}</li>
                    <li><strong>* Amenities:</strong> {currentJet.amenities}</li>
                    <li><strong>* Range:</strong> {currentJet.range}</li>
                    <li><strong>^ Speed:</strong> {currentJet.speed}</li>
                </ul>
            </div>

            <div className="fleet-slider-container">
                <div className="fleet-slider-nav">
                    {fleetData.map((jet, index) => (
                        <div 
                            key={jet.id}
                            className={`slider-item ${index === activeIndex ? 'active' : ''}`}
                            onClick={() => setActiveIndex(index)}
                        >
                            {/* --- THE FIX IS HERE! --- */}
                            <div className="slider-thumb">
                                {/* Replace the text output with an actual img tag */}
                                <img 
                                    src={jet.thumb} 
                                    alt={jet.category} 
                                    className="slider-thumb-img" 
                                />
                            </div>
                            {/* --- END FIX --- */}

                            <span className="slider-label">{jet.category}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FleetSlider;