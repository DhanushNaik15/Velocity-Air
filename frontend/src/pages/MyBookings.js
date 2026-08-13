import React, { useEffect, useState } from 'react';
import api from '../services/api';
import authService from '../services/auth.service';

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const user = authService.getCurrentUser();
                const username = user ? user.username : ''; 
                const response = await api.get(`/flights/my-bookings/${username}`);
                setBookings(response.data);
            } catch (error) {
                console.error("Error fetching bookings", error);
            }
        };
        fetchBookings();
    }, []);

    // --- NEW: Delete Logic ---
    const handleDelete = async (bookingId) => {
        if (window.confirm("Are you sure you want to cancel this flight?")) {
            try {
                await api.delete(`/flights/booking/${bookingId}`);
                // Remove the deleted booking from the screen instantly
                setBookings(bookings.filter(b => b.id !== bookingId)); 
                alert("Booking cancelled successfully.");
            } catch (error) {
                console.error("Error deleting booking:", error);
                alert("Failed to cancel booking.");
            }
        }
    };

    // --- NEW: Print Logic ---
    const handlePrint = (booking) => {
        const printContent = `
            <div style="font-family: Arial, sans-serif; padding: 40px; color: black; max-width: 600px; margin: 0 auto; border: 2px solid #8b0000; border-radius: 10px;">
                <h1 style="color: #8b0000; text-align: center; text-transform: uppercase;">Velocity Air Boarding Pass</h1>
                <hr style="border: 1px solid #ccc;" />
                <h3 style="margin-top: 30px;">Passenger Details</h3>
                <p><strong>Name:</strong> ${booking.username}</p>
                <p><strong>Booking ID:</strong> ${booking.id}</p>
                <h3 style="margin-top: 30px;">Flight Details</h3>
                <p><strong>Flight ID:</strong> ${booking.flightId}</p>
                <p><strong>Status:</strong> ${booking.status}</p>
                <p><strong>Seats Booked:</strong> ${booking.seatsBooked}</p>
                <hr style="border: 1px solid #ccc; margin-top: 40px;" />
                <p style="text-align: center; font-style: italic; color: #555;">Thank you for flying with Velocity Air. Have a safe journey!</p>
            </div>
        `;
        
        // Open a temporary window, write the ticket, and trigger print
        const printWindow = window.open('', '_blank', 'width=800,height=600');
        printWindow.document.write(printContent);
        printWindow.document.close();
        printWindow.focus();
        // Slight delay ensures styles load before printing
        setTimeout(() => {
            printWindow.print();
            printWindow.close();
        }, 250);
    };

	return (
	        <div className="bookings-page">
	            <h2 className="page-title">My Jet Bookings</h2>
	            
	            {bookings.length === 0 ? (
	                <p className="no-bookings">You have no active bookings.</p>
	            ) : (
	                <div className="bookings-grid">
	                    {bookings.map((b) => (
	                        <div key={b.id} className="booking-card">
	                            <div className="card-header">
	                                <span className="status-badge {b.status.toLowerCase()}">
	                                    {b.status}
	                                </span>
	                            </div>
	                            
	                            <div className="card-body">
	                                <p><strong>Flight ID:</strong> <br/>{b.flightId}</p>
	                                <p><strong>Seats Booked:</strong> {b.seatsBooked}</p>
	                            </div>
	                            
	                            <div className="booking-actions">
	                                <button className="action-btn print-btn" onClick={() => handlePrint(b)}>
	                                    🖨️ Print Ticket
	                                </button>
	                                
	                                <button className="action-btn cancel-btn" onClick={() => handleDelete(b.id)}>
	                                    ❌ Cancel
	                                </button>
	                            </div>
	                        </div>
	                    ))}
	                </div>
	            )}
	        </div>
	    )};

export default MyBookings;