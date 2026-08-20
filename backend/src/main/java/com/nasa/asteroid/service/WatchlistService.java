package com.nasa.asteroid.service;

import com.nasa.asteroid.dto.WatchlistRequest;
import com.nasa.asteroid.dto.WatchlistResponse;
import com.nasa.asteroid.model.AppUser;
import com.nasa.asteroid.model.WatchlistItem;
import com.nasa.asteroid.repository.WatchlistRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class WatchlistService {

    private final WatchlistRepository repository;

    public WatchlistService(WatchlistRepository repository) {
        this.repository = repository;
    }

    public List<WatchlistResponse> getAllWatchlistItems(AppUser user) {
        return repository.findByUserId(user.getId()).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public WatchlistResponse saveWatchlistItem(WatchlistRequest request, AppUser user) {
        WatchlistItem item = repository.findByAsteroidIdAndUserId(request.asteroidId(), user.getId())
                .orElseGet(() -> {
                    WatchlistItem newItem = new WatchlistItem();
                    newItem.setAsteroidId(request.asteroidId());
                    newItem.setUser(user);
                    return newItem;
                });
        
        item.setAsteroidName(request.asteroidName());
        item.setUserNotes(request.userNotes());
        
        WatchlistItem saved = repository.save(item);
        return mapToResponse(saved);
    }

    public void deleteWatchlistItem(UUID id, AppUser user) {
        repository.findById(id).ifPresent(item -> {
            if (item.getUser().getId().equals(user.getId())) {
                repository.deleteById(id);
            }
        });
    }

    private WatchlistResponse mapToResponse(WatchlistItem item) {
        return new WatchlistResponse(
                item.getId(),
                item.getAsteroidId(),
                item.getAsteroidName(),
                item.getUserNotes(),
                item.getCreatedAt(),
                item.getUpdatedAt()
        );
    }
}
