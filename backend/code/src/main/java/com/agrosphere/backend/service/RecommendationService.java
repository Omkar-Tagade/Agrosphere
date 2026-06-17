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
                 * ===== STRICT STATE FILTER =====
                 * Allow:
                 * - Exact farmer state
                 * - All India schemes
                 */
                boolean stateMatch =
                        scheme.getState().equalsIgnoreCase("All")
                                || scheme.getState()
                                .equalsIgnoreCase(farmer.getState());

                /*
                 * ===== STRICT CROP FILTER =====
                 * Allow:
                 * - All crop schemes
                 * - Exact crop match
                 */
                boolean cropMatch =
                        scheme.getCrops().equalsIgnoreCase("All")
                                || scheme.getCrops()
                                .toLowerCase()
                                .contains(
                                        farmer.getCropType().toLowerCase()
                                );

                log.info(
                        "🌍 State Match: {} | 🌾 Crop Match: {}",
                        stateMatch,
                        cropMatch
                );

                /*
                 * ===== FINAL FILTER =====
                 */
                if (eligible == 1
                        && probability >= 0.50
                        && stateMatch
                        && cropMatch) {

                    RecommendationResponse response =
                            new RecommendationResponse(
                                    scheme,
                                    eligible,
                                    probability,
                                    cluster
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