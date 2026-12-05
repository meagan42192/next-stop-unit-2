package com.nextstop.next_stop_api.models;

import jakarta.persistence.*;

@Entity
public class PackingItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String category;

    @ManyToOne
    @JoinColumn(name = "packing_list_id")
    private PackingList packingList;
}
