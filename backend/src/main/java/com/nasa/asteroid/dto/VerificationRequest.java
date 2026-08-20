package com.nasa.asteroid.dto;

public record VerificationRequest(
    String username,
    String code
) {}
