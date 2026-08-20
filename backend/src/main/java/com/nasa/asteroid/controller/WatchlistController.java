package com.nasa.asteroid.controller;

import com.nasa.asteroid.dto.WatchlistRequest;
import com.nasa.asteroid.dto.WatchlistResponse;
import com.nasa.asteroid.model.AppUser;
import com.nasa.asteroid.service.WatchlistService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/watchlist")
public class WatchlistController {

    private final WatchlistService watchlistService;

    public WatchlistController(WatchlistService watchlistService) {
        this.watchlistService = watchlistService;
    }

    @GetMapping
    public ResponseEntity<List<WatchlistResponse>> getAll(@AuthenticationPrincipal AppUser user) {
        return ResponseEntity.ok(watchlistService.getAllWatchlistItems(user));
    }

    @PostMapping
    public ResponseEntity<WatchlistResponse> save(@Valid @RequestBody WatchlistRequest request, @AuthenticationPrincipal AppUser user) {
        return ResponseEntity.ok(watchlistService.saveWatchlistItem(request, user));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id, @AuthenticationPrincipal AppUser user) {
        watchlistService.deleteWatchlistItem(id, user);
        return ResponseEntity.noContent().build();
    }
}
