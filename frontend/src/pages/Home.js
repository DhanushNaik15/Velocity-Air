import React, { useState, useEffect } from 'react'; // Combined into one line!
import api from '../services/api';
import authService from '../services/auth.service';
import './Home.css';	
import FleetSlider from '../components/FleetSlider';
import EmptyLegs from '../components/EmptyLegs';


const Home = () => {
    const [flights, setFlights] = useState([]);
    const user = authService.getCurrentUser();

    useEffect(() => {
        fetchFlights();
    }, []);
	
	useEffect(() => {
	        const handleScroll = () => {
	            const nav = document.querySelector('.navbar');
	            if (nav) { // Added a safety check so React doesn't crash
	                if (window.scrollY > 50) nav.classList.add('scrolled');
	                else nav.classList.remove('scrolled');
	            }
	        };
	        window.addEventListener('scroll', handleScroll);
	        return () => window.removeEventListener('scroll', handleScroll);
	    }, []);

	const fetchFlights = async () => {
	    try {
	        const response = await api.get('/flights/available');
	        setFlights(response.data); // Assuming your state is named flights
	    } catch (error) {
	        console.error("Error fetching flights:", error);
	    }
	};

	const handleBook = async (flightId) => {
	    try {
	        const user = authService.getCurrentUser();
	        if (!user) {
	            alert("Please log in to book a flight.");
	            return;
	        }

	        // Send BOTH the flight ID and the username to the backend
	        await api.post('/flights/book', { 
	            flightId: flightId,
	            username: user.username // Add this!
	        });
	        
	        alert("Flight booked successfully!");
	        window.location.reload(); // Refresh to show updated seats
	    } catch (error) {
	        console.error("Booking failed:", error);
	        alert("Booking failed.");
	    }
	};
	
	const HeroSection = () => (
	  <div className="hero-container">
	  <video autoPlay loop muted playsInline className="hero-video">
	      <source src="/istockphoto-2195519890-640_adpp_is.mp4" type="video/mp4" />
	  </video>
	    <div className="hero-content">
	      <h1>The Future of Private Aviation</h1>
	      <p>Seamless, global, and exceptionally yours.</p>
	    </div>
	  </div>
	);
	
	{flights.map((flight) => {
	    // 1. Check if the current time is past the flight time
	    const hasDeparted = new Date(flight.departureTime) < new Date();

	    return (
	        <div key={flight.id} className="jet-card">
	            {/* ... your other flight details ... */}
	            
	            <p><strong>Departure:</strong> {new Date(flight.departureTime).toLocaleString()}</p>

	            {/* 2. Update the button to disable itself if departed */}
	            <button 
	                className="book-btn" 
	                onClick={() => handleBook(flight.id)}
	                disabled={hasDeparted}
	                style={{ 
	                    opacity: hasDeparted ? 0.5 : 1, 
	                    cursor: hasDeparted ? 'not-allowed' : 'pointer',
	                    borderColor: hasDeparted ? 'red' : 'var(--luxury-gold)'
	                }}
	            >
	                {hasDeparted ? 'DEPARTED 🚫' : 'BOOK NOW ✈️'}
	            </button>
	        </div>
	    );
	})}

    return (
		<div className="velocity-home">
		            {/* ADD THIS LINE TO RENDER THE COMPONENT */}
		            <HeroSection /> 
					<FleetSlider />
					<EmptyLegs />
					
		            
		            <h2 className="page-title">Available Private Jets</h2>
		            <div className="jet-grid">
		                {flights.map((flight, index) => (
		                    <div 
		                        key={flight.id} 
		                        className="jet-card"
		                        // This inline style staggers the animation so they fly in one by one!
		                        style={{ animationDelay: `${index * 0.15}s` }} 
		                    >
		                        <h3>{flight.jetModel}</h3>
		                        <div className="flight-details">
		                            <p><strong>Route:</strong> {flight.departureLocation} ✈️ {flight.destination}</p>
		                            <p><strong>Time:</strong> {flight.departureTime}</p>
		                            <p><strong>Price:</strong> ${flight.pricePerSeat}</p>
		                            <p><strong>Available Seats:</strong> {flight.availableSeats}</p>
		                        </div>
		                        <button 
		                            onClick={() => handleBook(flight.id)} 
		                            disabled={flight.availableSeats === 0}
		                            className={`book-btn ${flight.availableSeats === 0 ? 'sold-out' : ''}`}
		                        >
		                            {flight.availableSeats === 0 ? 'Sold Out' : 'Book Now'}
		                        </button>
		                    </div>
		                ))}
		            </div>
		        </div>
		    );
		};
export default Home;