package com.nasa.asteroid.dto;

import java.time.ZonedDateTime;
import java.util.UUID;

public record WatchlistResponse(
    UUID id,
    String asteroidId,
    String asteroidName,
    String userNotes,
    ZonedDateTime createdAt,
    ZonedDateTime updatedAt
) {}
