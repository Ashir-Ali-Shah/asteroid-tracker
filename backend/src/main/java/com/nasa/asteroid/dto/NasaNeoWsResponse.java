package com.nasa.asteroid.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;
import java.util.Map;

public record NasaNeoWsResponse(
    @JsonProperty("element_count") int elementCount,
    @JsonProperty("near_earth_objects") Map<String, List<NasaAsteroid>> nearEarthObjects
) {
    public record NasaAsteroid(
        String id,
        String name,
        @JsonProperty("estimated_diameter") EstimatedDiameter estimatedDiameter,
        @JsonProperty("is_potentially_hazardous_asteroid") boolean isPotentiallyHazardous,
        @JsonProperty("close_approach_data") List<CloseApproachData> closeApproachData
    ) {}

    public record EstimatedDiameter(
        @JsonProperty("kilometers") Kilometers kilometers
    ) {}

    public record Kilometers(
        @JsonProperty("estimated_diameter_min") double estimatedDiameterMin,
        @JsonProperty("estimated_diameter_max") double estimatedDiameterMax
    ) {}

    public record CloseApproachData(
        @JsonProperty("close_approach_date") String closeApproachDate,
        @JsonProperty("relative_velocity") RelativeVelocity relativeVelocity,
        @JsonProperty("miss_distance") MissDistance missDistance
    ) {}

    public record RelativeVelocity(
        @JsonProperty("kilometers_per_hour") String kilometersPerHour
    ) {}

    public record MissDistance(
        @JsonProperty("kilometers") String kilometers
    ) {}
}
