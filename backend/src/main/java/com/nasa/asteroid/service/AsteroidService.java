package com.nasa.asteroid.service;

import com.nasa.asteroid.client.NasaApiClient;
import com.nasa.asteroid.dto.AsteroidDto;
import com.nasa.asteroid.dto.CloseApproachDto;
import com.nasa.asteroid.dto.DiameterRangeDto;
import com.nasa.asteroid.dto.NasaNeoWsResponse;
import com.nasa.asteroid.strategy.AsteroidFilterStrategy;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AsteroidService {

    private final NasaApiClient nasaApiClient;

    public AsteroidService(NasaApiClient nasaApiClient) {
        this.nasaApiClient = nasaApiClient;
    }

    @Cacheable(value = "asteroid-feed", key = "#startDate + '-' + #endDate")
    public List<AsteroidDto> getAsteroids(String startDate, String endDate, List<AsteroidFilterStrategy> filters) {
        NasaNeoWsResponse response = nasaApiClient.getAsteroidsByDateRange(startDate, endDate);
        List<AsteroidDto> allAsteroids = mapResponseToDto(response);
        
        List<AsteroidDto> filtered = allAsteroids;
        for (AsteroidFilterStrategy filter : filters) {
            filtered = filter.filter(filtered);
        }
        return filtered;
    }

    private List<AsteroidDto> mapResponseToDto(NasaNeoWsResponse response) {
        List<AsteroidDto> result = new ArrayList<>();
        if (response.nearEarthObjects() != null) {
            response.nearEarthObjects().values().forEach(list -> {
                list.forEach(nasaAsteroid -> {
                    List<CloseApproachDto> approaches = nasaAsteroid.closeApproachData().stream()
                        .map(ca -> new CloseApproachDto(
                            ca.closeApproachDate(),
                            Double.parseDouble(ca.relativeVelocity().kilometersPerHour()),
                            Double.parseDouble(ca.missDistance().kilometers())
                        )).collect(Collectors.toList());
                        
                    DiameterRangeDto diameter = new DiameterRangeDto(
                        nasaAsteroid.estimatedDiameter().kilometers().estimatedDiameterMin(),
                        nasaAsteroid.estimatedDiameter().kilometers().estimatedDiameterMax()
                    );
                    
                    result.add(new AsteroidDto(
                        nasaAsteroid.id(),
                        nasaAsteroid.name(),
                        diameter,
                        nasaAsteroid.isPotentiallyHazardous(),
                        approaches
                    ));
                });
            });
        }
        return result;
    }
}
