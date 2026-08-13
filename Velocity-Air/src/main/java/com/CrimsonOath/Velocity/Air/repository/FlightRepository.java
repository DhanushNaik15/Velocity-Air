package com.CrimsonOath.Velocity.Air.repository;

import com.CrimsonOath.Velocity.Air.model.Flight;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface FlightRepository extends MongoRepository<Flight, String> {
}