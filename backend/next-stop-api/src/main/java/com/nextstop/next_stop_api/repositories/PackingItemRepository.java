package com.nextstop.next_stop_api.repositories;

import com.nextstop.next_stop_api.models.PackingItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PackingItemRepository extends JpaRepository<PackingItem, Long> {
}
