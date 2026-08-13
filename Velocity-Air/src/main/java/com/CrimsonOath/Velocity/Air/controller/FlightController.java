package com.CrimsonOath.Velocity.Air.controller;

import com.CrimsonOath.Velocity.Air.model.Flight;
import com.CrimsonOath.Velocity.Air.repository.FlightRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/flights")
@CrossOrigin(origins = "http://localhost:3000")
public class FlightController {

    @Autowired
    private FlightRepository flightRepository;

    // This is the exact endpoint your React Home.js is looking for!
    @GetMapping("/available")
    public List<Flight> getAvailableFlights() {
        return flightRepository.findAll(); 
    }
}