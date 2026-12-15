package com.nextstop.next_stop_api.controllers;

import com.nextstop.next_stop_api.dto.TripDTO;
import com.nextstop.next_stop_api.models.Destination;
import com.nextstop.next_stop_api.models.Trip;
import com.nextstop.next_stop_api.repositories.DestinationRepository;
import com.nextstop.next_stop_api.repositories.TripRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.resource.NoResourceFoundException;
import com.nextstop.next_stop_api.models.TripPackingItem;
import com.nextstop.next_stop_api.repositories.TripPackingItemRepository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@RestController
@RequestMapping("/api/trips")
public class TripController {

    @Autowired
    TripRepository tripRepository;

    @Autowired
    DestinationRepository destinationRepository;

    @Autowired
    TripPackingItemRepository tripPackingItemRepository;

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

        Destination destination = destinationRepository
                .findById(tripData.getDestinationId()).orElse(null);

        if (destination == null){
            return new ResponseEntity<>("Destination not found", HttpStatus.NOT_FOUND);
        }

        Trip trip = new Trip(
                destination,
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
            Destination destination = destinationRepository
                    .findById(tripData.getDestinationId()).orElse(null);

            if (destination == null){
                return new ResponseEntity<>("Destination not found", HttpStatus.NOT_FOUND);
            }

            trip.setDestination(destination);
            trip.setTripName(tripData.getTripName());
            trip.setStatus(tripData.getStatus());
            trip.setStartDate(tripData.getStartDate());
            trip.setEndDate(tripData.getEndDate());

            tripRepository.save(trip);

            return new ResponseEntity<>(trip, HttpStatus.OK);
        }
    }

    @Transactional
    @DeleteMapping(value = "/delete/{tripId}")
    public ResponseEntity<?> deleteTrip(
            @PathVariable Long tripId)
            throws NoResourceFoundException {

        Trip trip = tripRepository.findById(tripId).orElse(null);

        if (trip == null) {
            String path = "/api/trips/delete/" + tripId;
            throw new NoResourceFoundException(HttpMethod.DELETE, path, "Trip not found");
        } else {
            List<TripPackingItem> allTripPackingItems =
                    tripPackingItemRepository.findAll();

            for (TripPackingItem packingItem : allTripPackingItems) {
                if (packingItem.getTrip().getId().equals(tripId)) {
                    tripPackingItemRepository.deleteById(packingItem.getId());
                }
            }

            tripRepository.deleteById(tripId);

            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
    }
}