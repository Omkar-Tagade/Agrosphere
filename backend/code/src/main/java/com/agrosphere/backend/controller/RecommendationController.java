package com.agrosphere.backend.controller;

import com.agrosphere.backend.dto.RecommendationResponse;
import com.agrosphere.backend.entity.FarmerProfile;
import com.agrosphere.backend.repo.FarmerProfileRepository;
import com.agrosphere.backend.service.RecommendationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;
import java.util.Collections;
import java.util.Optional;

@RestController
@RequestMapping("/api/recommendations")
@CrossOrigin
public class RecommendationController {

    private final RecommendationService recommendationService;

    @Autowired
    private FarmerProfileRepository farmerRepo;

    public RecommendationController(
            RecommendationService recommendationService
    ) {
        this.recommendationService = recommendationService;
    }

    /**
     * AI-powered personalized recommendations for the logged-in user (GET)
     */
    @GetMapping
    public ResponseEntity<?> getRecommendationsForCurrentUser(Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Unauthorized");
        }
        
        Optional<FarmerProfile> farmerOpt = farmerRepo.findByPhone(principal.getName());
        if (farmerOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Profile not found");
        }
        
        FarmerProfile farmer = farmerOpt.get();
        
        // If profile is incomplete, do not call ML service
        if (farmer.getProfileCompleted() == null || !farmer.getProfileCompleted()) {
            return ResponseEntity.ok(Collections.emptyList());
        }
        
        List<RecommendationResponse> recommendations = recommendationService.getRecommendedSchemes(farmer);
        return ResponseEntity.ok(recommendations);
    }

    /**
     * AI-powered personalized recommendations (POST)
     */
    @PostMapping
    public ResponseEntity<?> getRecommendations(
            @RequestBody FarmerProfile farmer
    ) {
        // If profile is incomplete, do not call ML service
        if (farmer == null || farmer.getProfileCompleted() == null || !farmer.getProfileCompleted()) {
            return ResponseEntity.ok(Collections.emptyList());
        }
        
        List<RecommendationResponse> recommendations = recommendationService.getRecommendedSchemes(farmer);
        return ResponseEntity.ok(recommendations);
    }
}