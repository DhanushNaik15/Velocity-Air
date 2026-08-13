package com.CrimsonOath.Velocity.Air.repository;

import com.CrimsonOath.Velocity.Air.model.Booking;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface BookingRepository extends MongoRepository<Booking, String> {
    // Spring Data MongoDB will automatically write the query for this!
    List<Booking> findByUsername(String username); 
}