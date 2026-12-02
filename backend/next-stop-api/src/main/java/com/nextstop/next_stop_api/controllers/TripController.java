package com.nextstop.next_stop_api.controllers;

import com.nextstop.next_stop_api.repositories.TripRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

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
}