package com.agrosphere.backend.service;

import com.agrosphere.backend.entity.FarmerProfile;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Slf4j
@Service
public class MLService {
    private final RestTemplate restTemplate;

    @Value("${ml.service.url:http://localhost:8000}")
    private String mlServiceUrl;

    public MLService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    /**
     * Get cluster prediction from ML service
     *
     * @param farmer FarmerProfile containing landSize and cropType
     * @return cluster ID (0, 1, or 2)
     * @throws RuntimeException if ML service is unavailable
     */
    public Map<String, Object> getPrediction(
            FarmerProfile farmer,
            String scheme
    ) {

        log.info("🤖 Calling ML service for farmer: {}", farmer.getName());

        String url = mlServiceUrl;

        try {

            // Request body
            Map<String, Object> requestBody = new HashMap<>();

            requestBody.put("state", farmer.getState());
            requestBody.put("cropType", farmer.getCropType());
            requestBody.put("landSize", farmer.getLandSize());

            // Actual profile values
            requestBody.put("age", farmer.getAge());
            requestBody.put("income", farmer.getIncome());
            requestBody.put("category", farmer.getCategory());

            requestBody.put("scheme", scheme);

            log.info("📤 Sending to ML service: {}", requestBody);

            // Headers
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            // Request
            HttpEntity<Map<String, Object>> request =
                    new HttpEntity<>(requestBody, headers);

            // API call
            ResponseEntity<Map> response = restTemplate.exchange(
                    url,
                    HttpMethod.POST,
                    request,
                    Map.class
            );

            Map<String, Object> responseBody = response.getBody();

            if (responseBody != null) {

                log.info("✅ ML Prediction: {}", responseBody);

                return responseBody;

            } else {

                throw new RuntimeException("Empty ML response");
            }

        } catch (Exception e) {

            log.error("❌ ML Service Error: {}", e.getMessage());

            // fallback response
            Map<String, Object> fallback = new HashMap<>();

            fallback.put("eligible", 1);
            fallback.put("probability", 0.50);
            fallback.put("cluster", getFallbackCluster(farmer.getLandSize()));

            return fallback;
        }
    }

    /**
     * Fallback clustering logic if ML service is down
     *
     * @param landSize farmer's land size in acres
     * @return cluster ID
     */
    private int getFallbackCluster(double landSize) {
        if (landSize < 2.5) {
            return 0;  // Small farmers
        } else if (landSize <= 10) {
            return 1;  // Medium farmers
        } else {
            return 2;  // Large farmers
        }
    }
}
