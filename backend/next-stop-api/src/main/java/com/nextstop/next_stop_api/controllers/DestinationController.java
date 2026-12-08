package com.nextstop.next_stop_api.controllers;

import com.nextstop.next_stop_api.models.Destination;
import com.nextstop.next_stop_api.repositories.DestinationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/destinations")
public class DestinationController {

    @Autowired
    DestinationRepository destinationRepository;

    @GetMapping("")
    public ResponseEntity<?> getAllDestinations(){
        List<Destination> allDestinations = destinationRepository.findAll();
        return new ResponseEntity<>(allDestinations, HttpStatus.OK);
    }
}
