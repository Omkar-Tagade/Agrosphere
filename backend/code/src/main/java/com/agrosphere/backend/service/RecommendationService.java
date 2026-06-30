package com.agrosphere.backend.service;

import com.agrosphere.backend.dto.RecommendationResponse;
import com.agrosphere.backend.entity.FarmerProfile;
import com.agrosphere.backend.entity.Scheme;
import com.agrosphere.backend.repo.SchemeRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
public class RecommendationService {

    @Autowired
    private MLService mlService;

    @Autowired
    private SchemeRepository schemeRepository;

    /**
     * AI-powered recommendation system
     *
     * Flow:
     * 1. Fetch all schemes
     * 2. Send each scheme + farmer profile to ML model
     * 3. Get eligibility + probability + cluster
     * 4. Keep best schemes
     */
    public List<RecommendationResponse> getRecommendedSchemes(
            FarmerProfile farmer
    ) {

        log.info("🎯 Getting recommendations for: {}", farmer.getName());

        // Fetch matching schemes directly from DB
        List<Scheme> allSchemes = schemeRepository.findCandidateSchemes(
                farmer.getState(),
                farmer.getCropType()
        );

        // Final recommendation list
        List<RecommendationResponse> recommendations =
                new ArrayList<>();

        // Process each scheme
        for (Scheme scheme : allSchemes) {

            try {
                // Determine Priorities for Hybrid ML decision
                boolean isExactState = scheme.getState() != null && scheme.getState().equalsIgnoreCase(farmer.getState());
                boolean isUniversalState = scheme.getState() != null && scheme.getState().equalsIgnoreCase("All");
                
                boolean isExactCrop = scheme.getCrops() != null && scheme.getCrops().equalsIgnoreCase(farmer.getCropType());
                boolean isUniversalCrop = scheme.getCrops() == null || scheme.getCrops().isBlank() || scheme.getCrops().equalsIgnoreCase("All");

                int priorityLevel = 5;
                if (isExactState && isExactCrop) priorityLevel = 1;
                else if (isExactState && isUniversalCrop) priorityLevel = 2;
                else if (isUniversalState && isExactCrop) priorityLevel = 3;
                else if (isUniversalState && isUniversalCrop) priorityLevel = 4;

                /*
                 * ===== DEMOGRAPHIC FILTERS =====
                 */
                boolean ageMatch = (scheme.getMinAge() == null || farmer.getAge() >= scheme.getMinAge())
                        && (scheme.getMaxAge() == null || farmer.getAge() <= scheme.getMaxAge());

                boolean incomeMatch = scheme.getMaxIncome() == null || farmer.getIncome() <= scheme.getMaxIncome();

                boolean landSizeMatch = scheme.getMaxLandSize() == null || farmer.getLandSize() <= scheme.getMaxLandSize();

                boolean categoryMatch = true;

                if ("OBC".equalsIgnoreCase(farmer.getCategory())) {
                    categoryMatch = Boolean.TRUE.equals(scheme.getObcEligible());
                } else if ("SC".equalsIgnoreCase(farmer.getCategory())) {
                    categoryMatch = Boolean.TRUE.equals(scheme.getScEligible());
                } else if ("ST".equalsIgnoreCase(farmer.getCategory())) {
                    categoryMatch = Boolean.TRUE.equals(scheme.getStEligible());
                } else {
                    categoryMatch = Boolean.TRUE.equals(scheme.getGeneralEligible());
                }
                
                // Allow general-purpose schemes to bypass category strictness if they are universal
                if (!categoryMatch && priorityLevel == 4) {
                    categoryMatch = true;
                }

                // IF IT DOES NOT MATCH BASICS, SKIP
                if (!ageMatch || !incomeMatch || !landSizeMatch || !categoryMatch) {
                    continue;
                }

                log.info(
                        "✅ Scheme Passed Filter: {} (Priority {})",
                        scheme.getTitle(),
                        priorityLevel
                );

                /*
                 * ===== HYBRID ML CALL =====
                 * Only call ML for highly specific schemes to save HTTP latency
                 */
                int eligible = 1;
                double probability = 0.75; // Default good probability for general schemes
                int cluster = priorityLevel; // Store priority in cluster for sorting

                if (priorityLevel == 1 || priorityLevel == 3) {
                    Map<String, Object> prediction =
                            mlService.getPrediction(farmer, scheme.getTitle());
                    
                    eligible = ((Number) prediction.get("eligible")).intValue();
                    probability = ((Number) prediction.get("probability")).doubleValue();
                }

                /*
                 * ===== FINAL DECISION =====
                 */
                if (eligible == 1 && probability >= 0.50) {

                    StringBuilder reasonBuilder = new StringBuilder();
                    if (isExactState) {
                        reasonBuilder.append("Recommended because your state is ").append(farmer.getState()).append(". ");
                    }
                    if (isExactCrop) {
                        reasonBuilder.append("Recommended for ").append(farmer.getCropType()).append(" farmers. ");
                    }
                    if (isUniversalState && isUniversalCrop) {
                        reasonBuilder.append("Applicable to all farmers. ");
                    }
                    if (scheme.getMaxLandSize() != null) {
                        reasonBuilder.append("Eligible based on your land size. ");
                    }
                    if (!isUniversalState && !isUniversalCrop && reasonBuilder.length() < 100) {
                        reasonBuilder.append("Eligible for your farmer category. ");
                    }
                    
                    if (reasonBuilder.length() == 0) {
                        reasonBuilder.append("Eligible based on your demographic profile. ");
                    }

                    RecommendationResponse response =
                            new RecommendationResponse(
                                    scheme,
                                    eligible, 
                                    probability,
                                    cluster, // this holds priorityLevel
                                    reasonBuilder.toString().trim()
                            );

                    recommendations.add(response);
                }

            } catch (Exception e) {
                log.error("❌ Error processing scheme {} : {}", scheme.getTitle(), e.getMessage());
            }
        }

        /*
         * ===== PRIORITY-BASED RANKING =====
         */
        recommendations.sort((a, b) -> {
            int priorityA = a.getCluster(); // We stored priority in cluster
            int priorityB = b.getCluster();
            
            // Lower priority number is better (1 is best)
            if (priorityA != priorityB) {
                return Integer.compare(priorityA, priorityB);
            }
            
            // If same priority, sort by ML probability
            return Double.compare(b.getProbability(), a.getProbability());
        });

        log.info(
                "🎉 Final recommendations count: {}",
                recommendations.size()
        );

        /*
         * ===== RETURN TOP 5 =====
         */
        return recommendations.stream()
                .limit(20)
                .toList();
    }
}