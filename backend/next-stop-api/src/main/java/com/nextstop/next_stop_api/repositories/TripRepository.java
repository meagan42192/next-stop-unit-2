package com.nextstop.next_stop_api.repositories;

import com.nextstop.next_stop_api.models.Trip;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TripRepository extends JpaRepository<Trip, Long> {
}
