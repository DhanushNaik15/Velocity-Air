package com.CrimsonOath.Velocity.Air.controller;

import com.CrimsonOath.Velocity.Air.model.Booking;
import com.CrimsonOath.Velocity.Air.model.Flight;
import com.CrimsonOath.Velocity.Air.repository.BookingRepository;
import com.CrimsonOath.Velocity.Air.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/flights")
@CrossOrigin(origins = "http://localhost:3000")
public class BookingController {

    @Autowired
    private FlightRepository flightRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @PostMapping("/book")
    public ResponseEntity<?> bookFlight(@RequestBody Map<String, String> request) {
        String flightId = request.get("flightId");
        String username = request.get("username");

        // 1. Find the flight
        Optional<Flight> flightOpt = flightRepository.findById(flightId);
        if (flightOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Flight not found");
        }

        Flight flight = flightOpt.get();

        // 2. THE TIME CHECK (Must happen before booking!)
        if (LocalDateTime.now().isAfter(flight.getDepartureTime())) {
            throw new RuntimeException("Booking failed: This flight has already departed.");
        }

        // 3. Check if seats are available
        if (flight.getAvailableSeats() <= 0) {
            return ResponseEntity.badRequest().body("No seats available");
        }

        // 4. Decrease the seats and save the flight
        flight.setAvailableSeats(flight.getAvailableSeats() - 1);
        flightRepository.save(flight);

        // 5. Create the Booking receipt
        Booking booking = new Booking();
        booking.setFlightId(flightId);
        booking.setUsername(username);
        booking.setStatus("CONFIRMED");
        booking.setSeatsBooked(1);
        bookingRepository.save(booking);

        return ResponseEntity.ok("Booking successful");
    }

    // This ensures your MyBookings page can actually fetch the data!
    @GetMapping("/my-bookings/{username}")
    public List<Booking> getUserBookings(@PathVariable String username) {
        return bookingRepository.findByUsername(username); 
    }

    // Add this inside your BookingController class
    @DeleteMapping("/booking/{id}")
    public ResponseEntity<?> cancelBooking(@PathVariable String id) {
        Optional<Booking> bookingOpt = bookingRepository.findById(id);
        
        if(bookingOpt.isPresent()) {
            Booking booking = bookingOpt.get();
            
            // 1. Restore the available seat to the flight
            Optional<Flight> flightOpt = flightRepository.findById(booking.getFlightId());
            if (flightOpt.isPresent()) {
                Flight flight = flightOpt.get();
                flight.setAvailableSeats(flight.getAvailableSeats() + booking.getSeatsBooked());
                flightRepository.save(flight);
            }
            
            // 2. Delete the booking
            bookingRepository.deleteById(id);
            return ResponseEntity.ok("Booking cancelled successfully.");
        }
        
        return ResponseEntity.badRequest().body("Booking not found.");
    }
}