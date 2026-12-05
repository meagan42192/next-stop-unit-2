package com.nextstop.next_stop_api.controllers;

import com.nextstop.next_stop_api.models.PackingList;
import com.nextstop.next_stop_api.repositories.PackingListRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/packinglist")
public class PackingListController {

    @Autowired
    PackingListRepository packingListRepository;

    @GetMapping("")
    public ResponseEntity<?> getAllPackingLists(){
        List<PackingList> allPackingLists = packingListRepository.findAll();
        return new ResponseEntity<>(allPackingLists, HttpStatus.OK);
    }

}
