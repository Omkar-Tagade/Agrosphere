package com.agrosphere.backend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "schemes")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Scheme {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Govt / internal scheme code
    @Column(unique = true)
    private String schemeCode;

    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    // Eligibility in readable text (safe for now)
    @Column(columnDefinition = "TEXT")
    private String eligibility;

    @Column(columnDefinition = "TEXT")
    private String benefits;

    // Central / State
    private String schemeType;

    // Ministry name
    private String ministry;

    // Maharashtra,All OR All
    private String state;

    // Wheat,Rice,All
    private String crops;

    // Hard eligibility constraints for accurate recommendation
    private Integer minAge;
    
    private Integer maxAge;
    
    private Double maxIncome;
    
    private Double maxLandSize; // in hectares
    
    // Comma-separated list of allowed categories (e.g., "SC,ST", "General", "All")
    private String categories;

    // Online / Offline / Both
    private String applicationMode;

    @Column(columnDefinition = "TEXT")
    private String documents_required;

    // Official application URL
    private String apply_link;

    private Boolean active = true;

    private LocalDateTime createdAt = LocalDateTime.now();
}
