package com.nextstop.next_stop_api.models;

import jakarta.persistence.*;

import java.util.Objects;

@Entity
public class TripPackingItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String category;
    private boolean packed;

    @ManyToOne
    @JoinColumn(name = "trip_id")
    private Trip trip;

    public TripPackingItem(){

    }

    public TripPackingItem(String name, String category, boolean packed, Trip trip){
        this.name = name;
        this.category = category;
        this.packed = packed;
        this.trip = trip;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public boolean isPacked() {
        return packed;
    }

    public void setPacked(boolean packed) {
        this.packed = packed;
    }

    public Trip getTrip() {
        return trip;
    }

    public void setTrip(Trip trip) {
        this.trip = trip;
    }

    @Override
    public String toString() {
        return "TripPackingItem{" +
                "name='" + name + '\'' +
                ", category='" + category + '\'' +
                ", packed=" + packed +
                ", trip=" + trip +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass()) return false;
        TripPackingItem that = (TripPackingItem) o;
        return Objects.equals(id, that.id);
    }

    @Override
    public int hashCode() {
        return Objects.hashCode(id);
    }
}
