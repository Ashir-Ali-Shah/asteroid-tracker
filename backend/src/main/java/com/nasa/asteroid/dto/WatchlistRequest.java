package com.nasa.asteroid.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record WatchlistRequest(
    @NotBlank(message = "Asteroid ID is required")
    String asteroidId,
    
    @NotBlank(message = "Asteroid Name is required")
    String asteroidName,
    
    @Size(max = 2000, message = "Notes cannot exceed 2000 characters")
    String userNotes
) {}
