package com.nasa.asteroid.dto;

public record CloseApproachDto(
    String date,
    double relativeVelocityKmh,
    double missDistanceKm
) {}
