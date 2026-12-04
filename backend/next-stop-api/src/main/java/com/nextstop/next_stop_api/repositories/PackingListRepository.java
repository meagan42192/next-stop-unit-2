package com.nextstop.next_stop_api.repositories;

import com.nextstop.next_stop_api.models.PackingList;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PackingListRepository extends JpaRepository<PackingList, Long> {
}
