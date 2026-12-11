package com.nextstop.next_stop_api.controllers;

import com.nextstop.next_stop_api.models.Excursion;
import com.nextstop.next_stop_api.repositories.ExcursionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/excursions")
public class ExcursionController {

    @Autowired
    ExcursionRepository excursionRepository;

    @GetMapping("")
    public ResponseEntity<?> getAllExcursions(){
        List<Excursion> allExcursions = excursionRepository.findAll();
        return new ResponseEntity<>(allExcursions, HttpStatus.OK);
    }
}
