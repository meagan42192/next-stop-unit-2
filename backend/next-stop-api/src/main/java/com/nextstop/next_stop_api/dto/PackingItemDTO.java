package com.nextstop.next_stop_api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class PackingItemDTO {
    @NotBlank(message = "Item name is required")
    private String name;

    @NotBlank(message = "Category is required")
    private String category;

    @NotNull(message = "Packing list ID is required")
    private Long packingListId;

    public String getName(){
        return name;
    }

    public String getCategory(){
        return category;
    }

    public Long getPackingListId(){
        return packingListId;
    }
}
