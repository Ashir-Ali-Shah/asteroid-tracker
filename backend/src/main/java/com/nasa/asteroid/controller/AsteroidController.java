package com.nasa.asteroid.controller;

import com.nasa.asteroid.dto.AsteroidDto;
import com.nasa.asteroid.service.AsteroidService;
import com.nasa.asteroid.service.SseEmitterService;
import com.nasa.asteroid.strategy.AsteroidFilterStrategy;
import com.nasa.asteroid.strategy.HazardousFilterStrategy;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/v1/asteroids")
public class AsteroidController {

    private final AsteroidService asteroidService;
    private final SseEmitterService sseEmitterService;

    public AsteroidController(AsteroidService asteroidService, SseEmitterService sseEmitterService) {
        this.asteroidService = asteroidService;
        this.sseEmitterService = sseEmitterService;
    }

    @GetMapping("/today")
    public ResponseEntity<List<AsteroidDto>> getTodayAsteroids() {
        String today = LocalDate.now().toString();
        String nextWeek = LocalDate.now().plusDays(7).toString();
        return ResponseEntity.ok(asteroidService.getAsteroids(today, nextWeek, new ArrayList<>()));
    }

    @GetMapping("/hazardous")
    public ResponseEntity<List<AsteroidDto>> getHazardousAsteroids() {
        String today = LocalDate.now().toString();
        String nextWeek = LocalDate.now().plusDays(7).toString();
        List<AsteroidFilterStrategy> filters = List.of(new HazardousFilterStrategy(true));
        return ResponseEntity.ok(asteroidService.getAsteroids(today, nextWeek, filters));
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<AsteroidDto>> searchAsteroids(
            @RequestParam String startDate,
            @RequestParam String endDate,
            @RequestParam(defaultValue = "false") boolean hazardousOnly) {
        
        List<AsteroidFilterStrategy> filters = new ArrayList<>();
        if (hazardousOnly) {
            filters.add(new HazardousFilterStrategy(true));
        }
        return ResponseEntity.ok(asteroidService.getAsteroids(startDate, endDate, filters));
    }

    @GetMapping("/stream")
    public SseEmitter streamAlerts() {
        return sseEmitterService.subscribe();
    }
}
