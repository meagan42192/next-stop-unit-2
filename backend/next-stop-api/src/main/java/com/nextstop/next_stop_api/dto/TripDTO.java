package com.nextstop.next_stop_api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public class TripDTO {

    @NotNull(message = "Destination ID is required")
    private Long destinationId;

    @NotBlank(message = "Trip name is required")
    private String tripName;

    @NotBlank(message = "Trip status is required")
    private String status;

    private LocalDate startDate;

    private LocalDate endDate;

    public Long getDestinationId(){
        return destinationId;
    }

    public void setDestinationId(Long destinationId){
        this.destinationId = destinationId;
    }

    public String getTripName(){
        return tripName;
    }

    public void setTripName(String tripName){
        this.tripName = tripName;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }
}
