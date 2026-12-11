package com.nextstop.next_stop_api.repositories;

import com.nextstop.next_stop_api.models.TripPackingItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TripPackingItemRepository extends JpaRepository<TripPackingItem, Long> {

}
