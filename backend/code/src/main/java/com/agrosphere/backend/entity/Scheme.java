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

    @Column(unique = true)
    private String mySchemeId;

    @Column(unique = true)
    private String slug;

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

    private String implementingAgency;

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
    @Column(columnDefinition = "TEXT")
    private String officialWebsite;

    @Column(columnDefinition = "TEXT")
    private String guidelineUrl;

    @Column(columnDefinition = "TEXT")
    private String apply_link;

    private LocalDateTime lastSynced;

    private Boolean active = true;

    private Boolean generalEligible;
    private Boolean obcEligible;
    private Boolean scEligible;
    private Boolean stEligible;

    private LocalDateTime createdAt = LocalDateTime.now();
}
