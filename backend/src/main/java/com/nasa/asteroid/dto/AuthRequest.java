package com.nasa.asteroid.dto;

public record AuthRequest(
    String username,
    String password
) {}
