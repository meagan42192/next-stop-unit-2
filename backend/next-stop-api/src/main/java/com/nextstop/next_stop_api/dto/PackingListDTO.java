package com.nextstop.next_stop_api.dto;

import jakarta.validation.constraints.NotBlank;

public class PackingListDTO {
    @NotBlank(message = "Packing list name is required")
    private String name;

    public String getName() {
        return name;
    }

    public void setName(String name){
        this.name = name;
    }
}
