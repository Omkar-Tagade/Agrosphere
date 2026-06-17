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

        // Fetch all schemes
        List<Scheme> allSchemes = schemeRepository.findAll();

        // Final recommendation list
        List<RecommendationResponse> recommendations =
                new ArrayList<>();

        // Process each scheme
        for (Scheme scheme : allSchemes) {

            try {

                /*
                 * ===== CALL ML SERVICE =====
                 */
                Map<String, Object> prediction =
                        mlService.getPrediction(
                                farmer,
                                scheme.getSchemeCode()
                        );

                // Extract prediction data
                int eligible =
                        ((Number) prediction.get("eligible")).intValue();

                double probability =
                        ((Number) prediction.get("probability")).doubleValue();

                int cluster =
                        ((Number) prediction.get("cluster")).intValue();

                log.info(
                        "📊 Scheme: {} | Eligible: {} | Probability: {} | Cluster: {}",
                        scheme.getTitle(),
                        eligible,
                        probability,
                        cluster
                );

                /*
                 * ===== STRICT CONSTRAINT FILTERS =====
                 */
                boolean stateMatch = scheme.getState().equalsIgnoreCase("All")
                        || scheme.getState().equalsIgnoreCase(farmer.getState());

                boolean cropMatch = scheme.getCrops().equalsIgnoreCase("All")
                        || scheme.getCrops().toLowerCase().contains(farmer.getCropType().toLowerCase());

                boolean ageMatch = (scheme.getMinAge() == null || farmer.getAge() >= scheme.getMinAge())
                        && (scheme.getMaxAge() == null || farmer.getAge() <= scheme.getMaxAge());

                boolean incomeMatch = scheme.getMaxIncome() == null || farmer.getIncome() <= scheme.getMaxIncome();

                boolean landSizeMatch = scheme.getMaxLandSize() == null || farmer.getLandSize() <= scheme.getMaxLandSize();

                boolean categoryMatch = scheme.getCategories() == null 
                        || scheme.getCategories().equalsIgnoreCase("All")
                        || scheme.getCategories().contains(farmer.getCategory());

                log.info(
                        "🌍 State: {} | 🌾 Crop: {} | 👤 Age: {} | 💰 Income: {} | 🏞️ Land: {} | 🏷️ Category: {}",
                        stateMatch, cropMatch, ageMatch, incomeMatch, landSizeMatch, categoryMatch
                );

                /*
                 * ===== FINAL FILTER =====
                 */
                if (eligible == 1
                        && probability >= 0.50
                        && stateMatch
                        && cropMatch
                        && ageMatch
                        && incomeMatch
                        && landSizeMatch
                        && categoryMatch) {

                    // Generate a dynamic reason based on the matched traits
                    StringBuilder reasonBuilder = new StringBuilder();
                    reasonBuilder.append("Highly recommended for ").append(farmer.getCategory()).append(" farmers ");
                    if (!scheme.getState().equalsIgnoreCase("All")) {
                        reasonBuilder.append("in ").append(farmer.getState()).append(" ");
                    } else {
                        reasonBuilder.append("across India ");
                    }
                    if (!scheme.getCrops().equalsIgnoreCase("All")) {
                        reasonBuilder.append("cultivating ").append(farmer.getCropType()).append(". ");
                    } else {
                        reasonBuilder.append("for any crop type. ");
                    }
                    if (scheme.getMaxLandSize() != null && scheme.getMaxLandSize() <= 10.0) {
                        reasonBuilder.append("Ideal for small/marginal landholders (you have ").append(farmer.getLandSize()).append(" acres). ");
                    }
                    if (scheme.getMaxIncome() != null && scheme.getMaxIncome() < 1000000.0) {
                         reasonBuilder.append("Meets the income criteria for this scheme.");
                    }

                    RecommendationResponse response =
                            new RecommendationResponse(
                                    scheme,
                                    eligible,
                                    probability,
                                    cluster,
                                    reasonBuilder.toString().trim()
                            );

                    recommendations.add(response);

                    log.info(
                            "✅ Added scheme: {}",
                            scheme.getTitle()
                    );
                }

            } catch (Exception e) {

                log.error(
                        "❌ Error processing scheme {} : {}",
                        scheme.getTitle(),
                        e.getMessage()
                );
            }
        }

        /*
         * ===== PRODUCTION-GRADE RANKING =====
         *
         * Priority:
         * 1. Exact State Match
         * 2. Exact Crop Match
         * 3. Central Schemes
         * 4. Higher ML Probability
         * 5. Cluster Bonus
         */
        recommendations.sort((a, b) -> {

            String farmerState =
                    farmer.getState().toLowerCase();

            String farmerCrop =
                    farmer.getCropType().toLowerCase();

            /*
             * ===== SCORE A =====
             */
            int scoreA = 0;

            // STATE PRIORITY
            if (a.getScheme().getState()
                    .equalsIgnoreCase(farmer.getState())) {

                scoreA += 100;

            } else if (a.getScheme().getState()
                    .equalsIgnoreCase("All")) {

                scoreA += 50;
            }

            // CROP PRIORITY
            if (a.getScheme().getCrops()
                    .equalsIgnoreCase("All")) {

                scoreA += 20;

            } else if (a.getScheme().getCrops()
                    .toLowerCase()
                    .contains(farmerCrop)) {

                scoreA += 40;
            }

            // ML PROBABILITY
            scoreA += (int) (a.getProbability() * 100);

            // CLUSTER BONUS
            if (a.getCluster() == 0) {
                scoreA += 10;
            }

            /*
             * ===== SCORE B =====
             */
            int scoreB = 0;

            // STATE PRIORITY
            if (b.getScheme().getState()
                    .equalsIgnoreCase(farmer.getState())) {

                scoreB += 100;

            } else if (b.getScheme().getState()
                    .equalsIgnoreCase("All")) {

                scoreB += 50;
            }

            // CROP PRIORITY
            if (b.getScheme().getCrops()
                    .equalsIgnoreCase("All")) {

                scoreB += 20;

            } else if (b.getScheme().getCrops()
                    .toLowerCase()
                    .contains(farmerCrop)) {

                scoreB += 40;
            }

            // ML PROBABILITY
            scoreB += (int) (b.getProbability() * 100);

            // CLUSTER BONUS
            if (b.getCluster() == 0) {
                scoreB += 10;
            }

            log.info(
                    "📈 Ranking -> {} : {} | {} : {}",
                    a.getScheme().getTitle(),
                    scoreA,
                    b.getScheme().getTitle(),
                    scoreB
            );

            // DESCENDING SORT
            return Integer.compare(scoreB, scoreA);
        });

        log.info(
                "🎉 Final recommendations count: {}",
                recommendations.size()
        );

        /*
         * ===== RETURN TOP 5 =====
         */
        return recommendations.stream()
                .limit(10)
                .toList();
    }
}