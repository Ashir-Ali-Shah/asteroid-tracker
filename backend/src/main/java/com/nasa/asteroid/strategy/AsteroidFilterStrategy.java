package com.nasa.asteroid.strategy;

import com.nasa.asteroid.dto.AsteroidDto;
import java.util.List;

public interface AsteroidFilterStrategy {
    List<AsteroidDto> filter(List<AsteroidDto> asteroids);
}
