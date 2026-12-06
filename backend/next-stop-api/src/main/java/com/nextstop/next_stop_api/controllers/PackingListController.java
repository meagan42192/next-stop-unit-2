package com.nextstop.next_stop_api.controllers;

import com.nextstop.next_stop_api.dto.PackingListDTO;
import com.nextstop.next_stop_api.models.PackingList;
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
@RequestMapping("/api/packinglists")
public class PackingListController {

    @Autowired
    PackingListRepository packingListRepository;

    @GetMapping("")
    public ResponseEntity<?> getAllPackingLists(){
        List<PackingList> allPackingLists = packingListRepository.findAll();
        return new ResponseEntity<>(allPackingLists, HttpStatus.OK);
    }

    @GetMapping(value = "/details/{packingListId}", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> getPackingListById(@PathVariable Long packingListId)
        throws NoResourceFoundException {

        PackingList packingList = packingListRepository
                .findById(packingListId).orElse(null);

        if (packingList == null){
            String path = "/api/packinglists/details/" + packingListId;
            throw new NoResourceFoundException(HttpMethod.GET, path, path);
        } else {
            return new ResponseEntity<>(packingList, HttpStatus.OK);
        }
    }

    @PostMapping(value = "/add",
            consumes = MediaType.APPLICATION_JSON_VALUE,
            produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> addNewPackingList(
           @Valid @RequestBody PackingListDTO packingListData){
        PackingList packingList = new PackingList(
                packingListData.getName()
        );
        packingListRepository.save(packingList);

        return new ResponseEntity<>(packingList, HttpStatus.CREATED);
    }

    @PutMapping(value = "/update/{packingListId}",
            consumes = MediaType.APPLICATION_JSON_VALUE,
            produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> updatePackingList(
            @PathVariable Long packingListId,
          @Valid @RequestBody PackingListDTO packingListData)
        throws NoResourceFoundException {
        PackingList packingList = packingListRepository
                .findById(packingListId).orElse(null);

        if (packingList == null) {
            String path = "/api/packinglists/update/" + packingListId;
            throw new NoResourceFoundException(HttpMethod.PUT, path, path);
        } else {
            packingList.setName(packingListData.getName());

            packingListRepository.save(packingList);

            return new ResponseEntity<>(packingList, HttpStatus.OK);
        }
    }

    @DeleteMapping(value = "/delete/{packingListId}")
    public ResponseEntity<?> deletePackingList(
            @PathVariable Long packingListId)
            throws NoResourceFoundException {
        PackingList packingList = packingListRepository
                .findById(packingListId).orElse(null);

        if(packingList == null){
            String path = "/api/packinglists/delete/" + packingListId;
            throw new NoResourceFoundException(HttpMethod.DELETE, path, path);
        } else {
            packingListRepository.deleteById(packingListId);

            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
    }
}
