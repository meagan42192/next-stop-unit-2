package com.nextstop.next_stop_api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class TripPackingItemDTO {
    @NotBlank(message = "Item name is required")
    private String name;

    @NotBlank(message = "Category is required")
    private String category;

    private boolean packed;

    @NotNull(message = "Trip ID is required")
    private Long tripId;

    public String getName(){
        return name;
    }

    public void setName(String name){
        this.name = name;
    }

    public String getCategory(){
        return category;
    }

    public void setCategory(String category){
        this.category = category;
    }

    public boolean isPacked(){
        return packed;
    }

    public void setPacked(boolean packed){
        this.packed = packed;
    }

    public Long getTripId(){
        return tripId;
    }

    public void setTripId(Long tripId){
        this.tripId = tripId;
    }
}
