package com.nasa.asteroid.dto;

public record AuthResponse(
    String token,
    String username,
    boolean requiresVerification
) {}
