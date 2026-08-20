package com.nasa.asteroid.service;

import com.nasa.asteroid.dto.AsteroidDto;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

@Service
@EnableScheduling
public class SseEmitterService {

    private final List<SseEmitter> emitters = new CopyOnWriteArrayList<>();
    private final AsteroidService asteroidService;

    public SseEmitterService(AsteroidService asteroidService) {
        this.asteroidService = asteroidService;
    }

    public SseEmitter subscribe() {
        SseEmitter emitter = new SseEmitter(60000L);
        emitters.add(emitter);
        
        emitter.onCompletion(() -> emitters.remove(emitter));
        emitter.onTimeout(() -> emitters.remove(emitter));
        emitter.onError((e) -> emitters.remove(emitter));
        
        return emitter;
    }

    @Scheduled(fixedRate = 30000)
    public void sendAsteroidAlerts() {
        if (emitters.isEmpty()) return;
        
        try {
            String today = LocalDate.now().toString();
            List<AsteroidDto> todayAsteroids = asteroidService.getAsteroids(today, today, new ArrayList<>());
            List<AsteroidDto> hazardous = todayAsteroids.stream().filter(AsteroidDto::isPotentiallyHazardous).toList();
            
            for (SseEmitter emitter : emitters) {
                try {
                    emitter.send(SseEmitter.event()
                            .name("asteroid-alert")
                            .data(hazardous));
                } catch (IOException e) {
                    emitters.remove(emitter);
                }
            }
        } catch (Exception e) {
            // Log error
        }
    }
}
