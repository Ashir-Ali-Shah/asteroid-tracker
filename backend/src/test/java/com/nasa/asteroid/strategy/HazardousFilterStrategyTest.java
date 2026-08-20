package com.nasa.asteroid.strategy;

import com.nasa.asteroid.dto.AsteroidDto;
import com.nasa.asteroid.dto.DiameterRangeDto;
import org.junit.jupiter.api.Test;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class HazardousFilterStrategyTest {

    @Test
    void filter_WhenRequireHazardousIsTrue_ReturnsOnlyHazardous() {
        HazardousFilterStrategy strategy = new HazardousFilterStrategy(true);
        AsteroidDto safe = new AsteroidDto("1", "Safe", new DiameterRangeDto(1, 2), false, List.of());
        AsteroidDto danger = new AsteroidDto("2", "Danger", new DiameterRangeDto(1, 2), true, List.of());
        
        List<AsteroidDto> result = strategy.filter(List.of(safe, danger));
        
        assertEquals(1, result.size());
        assertTrue(result.get(0).isPotentiallyHazardous());
    }

    @Test
    void filter_WhenRequireHazardousIsFalse_ReturnsAll() {
        HazardousFilterStrategy strategy = new HazardousFilterStrategy(false);
        AsteroidDto safe = new AsteroidDto("1", "Safe", new DiameterRangeDto(1, 2), false, List.of());
        AsteroidDto danger = new AsteroidDto("2", "Danger", new DiameterRangeDto(1, 2), true, List.of());
        
        List<AsteroidDto> result = strategy.filter(List.of(safe, danger));
        
        assertEquals(2, result.size());
    }
}
