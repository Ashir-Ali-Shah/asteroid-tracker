package com.nasa.asteroid.repository;

import com.nasa.asteroid.model.WatchlistItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface WatchlistRepository extends JpaRepository<WatchlistItem, UUID> {
    Optional<WatchlistItem> findByAsteroidIdAndUserId(String asteroidId, UUID userId);
    List<WatchlistItem> findByUserId(UUID userId);
}
