package com.nextstop.next_stop_api.controllers;

import com.nextstop.next_stop_api.dto.TripDTO;
import com.nextstop.next_stop_api.models.Trip;
import com.nextstop.next_stop_api.repositories.TripRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.util.List;

@RestController
@RequestMapping("/api/trips")
public class TripController {

    @Autowired
    TripRepository tripRepository;

    @GetMapping("")
    public ResponseEntity<?> getAllTrips(){
        List<Trip> allTrips = tripRepository.findAll();
        return new ResponseEntity<>(allTrips, HttpStatus.OK);
    }
    @GetMapping(value = "/details/{tripId}",
            produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getTripById(
            @PathVariable Long tripId)
            throws NoResourceFoundException {

        Trip trip = tripRepository.findById(tripId).orElse(null);

        if (trip == null) {
            String path = "/api/trips/details/" + tripId;
            throw new NoResourceFoundException(HttpMethod.GET, path, "Trip not found");
        } else {
            return new ResponseEntity<>(trip, HttpStatus.OK);
        }
    }

    @PostMapping(value = "/add",
            consumes = MediaType.APPLICATION_JSON_VALUE,
            produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> addNewTrip(
            @Valid @RequestBody TripDTO tripData) {

        Trip trip = new Trip(
                tripData.getDestinationId(),
                tripData.getTripName(),
                tripData.getStatus(),
                tripData.getStartDate(),
                tripData.getEndDate()
        );

        tripRepository.save(trip);

        return new ResponseEntity<>(trip, HttpStatus.CREATED);
    }

    @PutMapping(value = "/update/{tripId}",
            consumes = MediaType.APPLICATION_JSON_VALUE,
            produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> updateTrip(
            @PathVariable Long tripId,
            @Valid @RequestBody TripDTO tripData)
            throws NoResourceFoundException {

        Trip trip = tripRepository.findById(tripId).orElse(null);

        if (trip == null) {
            String path = "/api/trips/update/" + tripId;
            throw new NoResourceFoundException(HttpMethod.PUT, path, "Trip not found");
        } else {
            trip.setDestinationId(tripData.getDestinationId());
            trip.setTripName(tripData.getTripName());
            trip.setStatus(tripData.getStatus());
            trip.setStartDate(tripData.getStartDate());
            trip.setEndDate(tripData.getEndDate());

            tripRepository.save(trip);

            return new ResponseEntity<>(trip, HttpStatus.OK);
        }
    }

    @DeleteMapping(value = "/delete/{tripId}")
    public ResponseEntity<?> deleteTrip(
            @PathVariable Long tripId)
            throws NoResourceFoundException {

        Trip trip = tripRepository.findById(tripId).orElse(null);

        if (trip == null) {
            String path = "/api/trips/delete/" + tripId;
            throw new NoResourceFoundException(HttpMethod.DELETE, path, "Trip not found");
        } else {
            tripRepository.deleteById(tripId);

            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
    }
}