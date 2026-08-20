package com.nasa.asteroid.client;

import com.nasa.asteroid.dto.NasaNeoWsResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class NasaApiClient {

    private final RestClient restClient;
    private final String baseUrl;
    private final String apiKey;

    public NasaApiClient(RestClient restClient,
                         @Value("${nasa.api.base-url}") String baseUrl,
                         @Value("${nasa.api.key}") String apiKey) {
        this.restClient = restClient;
        this.baseUrl = baseUrl;
        this.apiKey = apiKey;
    }

    public NasaNeoWsResponse getAsteroidsByDateRange(String startDate, String endDate) {
        return restClient.get()
                .uri(baseUrl + "feed?start_date={startDate}&end_date={endDate}&api_key={apiKey}", 
                     startDate, endDate, apiKey)
                .retrieve()
                .body(NasaNeoWsResponse.class);
    }
}
