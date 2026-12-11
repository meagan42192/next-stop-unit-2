package com.nextstop.next_stop_api.controllers;

import com.nextstop.next_stop_api.models.Destination;
import com.nextstop.next_stop_api.repositories.DestinationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import javax.print.attribute.standard.Media;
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

    @GetMapping(value = "/details/{destinationId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getDestinationById(@PathVariable Long destinationId) throws NoResourceFoundException {
        Destination destination = destinationRepository.findById(destinationId).orElse(null);

        if (destination == null) {
            String path = "/api/destinations/details/" + destinationId;
            throw new NoResourceFoundException(HttpMethod.GET, path, path);
        } else {
            return new ResponseEntity<>(destination, HttpStatus.OK);
        }
    }
}
