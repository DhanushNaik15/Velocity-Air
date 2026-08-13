package com.CrimsonOath.Velocity.Air.controller;

import com.CrimsonOath.Velocity.Air.model.Flight;
import com.CrimsonOath.Velocity.Air.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/flights/admin") // Matches WebSecurityConfig path
@CrossOrigin(origins = "http://localhost:3000")
public class AdminFlightController {

    @Autowired
    private FlightRepository flightRepository;

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/add")
    public Flight addFlight(@RequestBody Flight flight) {
        return flightRepository.save(flight);
    }
}