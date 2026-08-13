import React, { useState } from 'react';
import api from '../services/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
    // 1. Set up state to hold the form data
    const [flightData, setFlightData] = useState({
        jetModel: '',
        departureLocation: '',
        destination: '',
        departureTime: '',
        availableSeats: '',
        pricePerSeat: ''
    });

    // 2. Handle input changes as the user types
    const handleChange = (e) => {
        setFlightData({ ...flightData, [e.target.name]: e.target.value });
    };

    // 3. The missing handleSubmit function to send data to the backend
    const handleSubmit = async (e) => {
        e.preventDefault(); // Stops the page from refreshing
        
        try {
            // Sends the new flight to your secure admin endpoint
            await api.post('/flights/admin/add', flightData);
            alert("Jet deployed successfully! ✈️");
            
            // Clear the form after success
            setFlightData({
                jetModel: '', departureLocation: '', destination: '',
                departureTime: '', availableSeats: '', pricePerSeat: ''
            });
        } catch (error) {
            console.error("Error deploying jet:", error);
            alert("Failed to deploy jet. Check your console.");
        }
    };

    return (
        <div className="admin-container">
            <div className="admin-card">
                <h2 className="admin-title">Fleet Command</h2>
                <p className="admin-subtitle">Deploy a new private jet to the network</p>
                
                <form className="admin-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <input 
                            type="text" 
                            name="jetModel"
                            value={flightData.jetModel}
                            onChange={handleChange}
                            className="form-input" 
                            placeholder="Jet Model (e.g. Gulfstream G650)" 
                            required 
                        />
						
						<input 
						        type="datetime-local" 
						        name="departureTime"
						        value={flightData.departureTime}
						        onChange={handleChange}
						        className="form-input" 
						        required 
						    />
                    </div>
                    
                    <div className="form-row">
                        <div className="form-group">
                            <input 
                                type="text" 
                                name="departureLocation"
                                value={flightData.departureLocation}
                                onChange={handleChange}
                                className="form-input" 
                                placeholder="Departure Location" 
                                required 
                            />
                        </div>
                        <div className="form-group">
                            <input 
                                type="text" 
                                name="destination"
                                value={flightData.destination}
                                onChange={handleChange}
                                className="form-input" 
                                placeholder="Destination" 
                                required 
                            />
                        </div>
                    </div>
                    
                    <div className="form-row">
                        <div className="form-group">
                            <input 
                                type="text" 
                                name="departureTime"
                                value={flightData.departureTime}
                                onChange={handleChange}
                                className="form-input" 
                                placeholder="Departure Time (e.g. 10:00 AM)" 
                                required 
                            />
                        </div>
                        <div className="form-group">
                            <input 
                                type="number" 
                                name="availableSeats"
                                value={flightData.availableSeats}
                                onChange={handleChange}
                                className="form-input" 
                                placeholder="Available Seats" 
                                required 
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <input 
                            type="number" 
                            name="pricePerSeat"
                            value={flightData.pricePerSeat}
                            onChange={handleChange}
                            className="form-input" 
                            placeholder="Price Per Seat ($)" 
                            required 
                        />
                    </div>
                    
                    <button type="submit" className="deploy-btn">Deploy Jet ✈️</button>
                </form>
            </div>
        </div>
    );
};

export default AdminDashboard;