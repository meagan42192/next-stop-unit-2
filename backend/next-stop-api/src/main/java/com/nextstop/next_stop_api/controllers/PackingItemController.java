package com.nextstop.next_stop_api.controllers;

import com.nextstop.next_stop_api.dto.PackingItemDTO;
import com.nextstop.next_stop_api.models.PackingItem;
import com.nextstop.next_stop_api.models.PackingList;
import com.nextstop.next_stop_api.repositories.PackingItemRepository;
import com.nextstop.next_stop_api.repositories.PackingListRepository;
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
@RequestMapping("/api/packingitems")
public class PackingItemController {

    @Autowired
    PackingItemRepository packingItemRepository;

    @Autowired
    PackingListRepository packingListRepository;

    @GetMapping("")
    public ResponseEntity<?> getAllPackingItems(){
        List<PackingItem> allPackingItems = packingItemRepository.findAll();
        return new ResponseEntity<>(allPackingItems, HttpStatus.OK);
    }

    @GetMapping(value = "/details/{packingItemId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getPackingItemsById(@PathVariable Long packingItemId)
            throws NoResourceFoundException {

        PackingItem packingItem = packingItemRepository
                .findById(packingItemId).orElse(null);

        if (packingItem == null){
            String path = "/api/packingitems/details/" + packingItemId;
            throw new NoResourceFoundException(HttpMethod.GET, path, path);
        } else {
            return new ResponseEntity<>(packingItem, HttpStatus.OK);
        }
    }

    @PostMapping(value = "/add",
            consumes = MediaType.APPLICATION_JSON_VALUE,
            produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> addNewPackingItem(
            @Valid @RequestBody PackingItemDTO packingItemData) {

        PackingList packingList = packingListRepository
                .findById(packingItemData.getPackingListId())
                .orElse(null);

        if (packingList == null) {
            return new ResponseEntity<>("Packing list not found",
                    HttpStatus.NOT_FOUND);
        } else {
            PackingItem packingItem = new PackingItem(
                    packingItemData.getName(),
                    packingItemData.getCategory(),
                    packingList
            );

            packingItemRepository.save(packingItem);

            return new ResponseEntity<>(packingItem, HttpStatus.CREATED);
        }
    }

    @PutMapping(value = "/update/{packingItemId}",
            consumes = MediaType.APPLICATION_JSON_VALUE,
            produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> updatePackingItem(
            @PathVariable Long packingItemId,
            @Valid @RequestBody PackingItemDTO packingItemData)
            throws NoResourceFoundException {

        PackingItem packingItem = packingItemRepository
                .findById(packingItemId).orElse(null);

        if (packingItem == null) {
            String path = "/api/packingitems/update/" + packingItemId;
            throw new NoResourceFoundException(HttpMethod.PUT, path, path);
        } else {

            PackingList packingList = packingListRepository
                    .findById(packingItemData.getPackingListId())
                    .orElse(null);

            if (packingList == null) {
                return new ResponseEntity<>("Packing list not found",
                        HttpStatus.NOT_FOUND);
            }

            packingItem.setName(packingItemData.getName());
            packingItem.setCategory(packingItemData.getCategory());
            packingItem.setPackingList(packingList);

            packingItemRepository.save(packingItem);

            return new ResponseEntity<>(packingItem, HttpStatus.OK);
        }
    }

    @DeleteMapping(value = "/delete/{packingItemId}")
    public ResponseEntity<?> deletePackingItem(
            @PathVariable Long packingItemId)
            throws NoResourceFoundException {
        PackingItem packingItem = packingItemRepository
                .findById(packingItemId).orElse(null);

        if(packingItem == null){
            String path = "/api/packingitems/delete/" + packingItemId;
            throw new NoResourceFoundException(HttpMethod.DELETE, path, path);
        } else {
            packingItemRepository.deleteById(packingItemId);

            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
    }
}
