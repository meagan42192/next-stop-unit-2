package com.nextstop.next_stop_api.controllers;

import com.nextstop.next_stop_api.models.TripPackingItem;
import com.nextstop.next_stop_api.repositories.TripPackingItemRepository;
import com.nextstop.next_stop_api.repositories.TripRepository;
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

import java.util.List;

@RestController
@RequestMapping("/api/trippackingitem")
public class TripPackingItemController {

    @Autowired
    TripPackingItemRepository tripPackingItemRepository;

    @Autowired
    TripRepository tripRepository;

    @GetMapping("")
    public ResponseEntity<?> getAllTripPackingItems(){
        List<TripPackingItem> allTripPackingItems =
                tripPackingItemRepository.findAll();

        return new ResponseEntity<>(allTripPackingItems, HttpStatus.OK);
    }

    @GetMapping(value = "/details/{tripPackingItemId}",
    produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getTripPackingItemById(
            @PathVariable Long tripPackingItemId)
        throws NoResourceFoundException {

        TripPackingItem tripPackingItem = tripPackingItemRepository.findById(tripPackingItemId).orElse(null);

        if (tripPackingItem == null) {
            String path = "/api/trippackingitems/details/" + tripPackingItemId;
            throw new NoResourceFoundException(HttpMethod.GET, path, path);
        } else {
            return new ResponseEntity<>(tripPackingItem, HttpStatus.OK);
        }
    }
}
