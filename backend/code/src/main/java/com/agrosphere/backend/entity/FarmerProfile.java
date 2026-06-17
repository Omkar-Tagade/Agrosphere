package com.agrosphere.backend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "farmer_profiles")
public class FarmerProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = true)
    private String state;

    @Column(name = "land_size", nullable = true)
    private Double landSize;

    @Column(name = "crop_type", nullable = true)
    private String cropType;

    @Column(nullable = true)
    private Integer age;

    @Column(nullable = true)
    private Double income;

    @Column(nullable = true)
    private String category;

    @Column(name = "profile_completed", nullable = false)
    @Builder.Default
    private Boolean profileCompleted = false;

    private String phone;

    @Column(unique = true)
    private String email;


    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();
}
