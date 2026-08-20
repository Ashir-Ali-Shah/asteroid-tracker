package com.nasa.asteroid.dto;

import java.util.List;

public record AsteroidDto(
    String id,
    String name,
    DiameterRangeDto estimatedDiameter,
    boolean isPotentiallyHazardous,
    List<CloseApproachDto> closeApproaches
) {}
