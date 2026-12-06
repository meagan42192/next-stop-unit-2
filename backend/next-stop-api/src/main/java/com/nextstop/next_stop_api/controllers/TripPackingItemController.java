package com.nextstop.next_stop_api.controllers;

import com.nextstop.next_stop_api.dto.TripPackingItemDTO;
import com.nextstop.next_stop_api.models.Trip;
import com.nextstop.next_stop_api.models.TripPackingItem;
import com.nextstop.next_stop_api.repositories.TripPackingItemRepository;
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
@RequestMapping("/api/trippackingitems")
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

    @PostMapping(value = "/add",
            consumes = MediaType.APPLICATION_JSON_VALUE,
            produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> addNewTripPackingItem(
            @Valid @RequestBody TripPackingItemDTO tripPackingItemData) {

        Trip trip = tripRepository
                .findById(tripPackingItemData.getTripId())
                .orElse(null);

        if (trip == null){
            return new ResponseEntity<>("Trip not found", HttpStatus.NOT_FOUND);
        } else {
            TripPackingItem tripPackingItem = new TripPackingItem(
                    tripPackingItemData.getName(),
                    tripPackingItemData.getCategory(),
                    false,
                    trip
            );
            tripPackingItemRepository.save(tripPackingItem);

            return new ResponseEntity<>(tripPackingItem, HttpStatus.CREATED);
        }
    }
    @PutMapping(value = "/update/{tripPackingItemId}",
            consumes = MediaType.APPLICATION_JSON_VALUE,
            produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> updateTripPackingItem(
            @PathVariable Long tripPackingItemId,
            @Valid @RequestBody TripPackingItemDTO tripPackingItemData)
            throws NoResourceFoundException {

        TripPackingItem tripPackingItem = tripPackingItemRepository
                .findById(tripPackingItemId).orElse(null);

        if (tripPackingItem == null) {
            String path = "/api/trippackingitems/update/" + tripPackingItemId;
            throw new NoResourceFoundException(HttpMethod.PUT, path, path);
        } else {

            Trip trip = tripRepository
                    .findById(tripPackingItemData.getTripId())
                            .orElse(null);
            if (trip == null){
                return new ResponseEntity<>("Trip not found",
                        HttpStatus.NOT_FOUND);
            }

            tripPackingItem.setName(tripPackingItemData.getName());
            tripPackingItem.setCategory(tripPackingItemData.getCategory());
            tripPackingItem.setPacked(tripPackingItemData.isPacked());
            tripPackingItem.setTrip(trip);

            tripPackingItemRepository.save(tripPackingItem);

            return new ResponseEntity<>(tripPackingItem, HttpStatus.OK);
        }
    }

    @DeleteMapping(value = "/delete/{tripPackingItemId}")
    public ResponseEntity<?> deleteTripPackingItem(
            @PathVariable Long tripPackingItemId)
            throws NoResourceFoundException {
        TripPackingItem tripPackingItem = tripPackingItemRepository
                .findById(tripPackingItemId).orElse(null);

        if(tripPackingItem == null){
            String path = "/api/trippackingitems/delete/" + tripPackingItemId;
            throw new NoResourceFoundException(HttpMethod.DELETE, path, path);
        } else {
            tripPackingItemRepository.deleteById(tripPackingItemId);

            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
    }
}
