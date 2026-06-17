package com.agrosphere.backend.dto;

import com.agrosphere.backend.entity.Scheme;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RecommendationResponse {
    private Scheme scheme;

    private int eligible;

    private double probability;

    private int cluster;

    private String reason;
}
