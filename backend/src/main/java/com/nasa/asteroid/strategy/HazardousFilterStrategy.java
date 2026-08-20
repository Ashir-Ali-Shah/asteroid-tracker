package com.nasa.asteroid.strategy;

import com.nasa.asteroid.dto.AsteroidDto;
import java.util.List;
import java.util.stream.Collectors;

public class HazardousFilterStrategy implements AsteroidFilterStrategy {
    private final boolean requireHazardous;

    public HazardousFilterStrategy(boolean requireHazardous) {
        this.requireHazardous = requireHazardous;
    }

    @Override
    public List<AsteroidDto> filter(List<AsteroidDto> asteroids) {
        if (!requireHazardous) return asteroids;
        return asteroids.stream()
                .filter(AsteroidDto::isPotentiallyHazardous)
                .collect(Collectors.toList());
    }
}
