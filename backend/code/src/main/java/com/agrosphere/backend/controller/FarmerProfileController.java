package com.agrosphere.backend.controller;

import com.agrosphere.backend.entity.FarmerProfile;
import com.agrosphere.backend.repo.FarmerProfileRepository;
import com.agrosphere.backend.service.FarmerProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.Map;
import java.util.HashMap;
import java.util.Optional;

@RestController
@RequestMapping("/api/farmer")
@CrossOrigin
public class FarmerProfileController {

    @Autowired
    private FarmerProfileService farmerService;

    @Autowired
    private FarmerProfileRepository farmerRepo;

    @PostMapping("/signup")
    public ResponseEntity<?> registerFarmer(@RequestBody FarmerProfile farmer) {
        Map<String, Object> response = new HashMap<>();
        try {
            FarmerProfile savedFarmer = farmerService.registerFarmer(farmer);
            response.put("success", true);
            response.put("id", savedFarmer.getId());
            response.put("user", savedFarmer);
            response.put("message", "Profile saved successfully");
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            response.put("success", false);
            response.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Server error: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Unauthorized");
        }
        Optional<FarmerProfile> farmerOpt = farmerRepo.findByPhone(principal.getName());
        if (farmerOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Profile not found");
        }
        return ResponseEntity.ok(farmerOpt.get());
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(@RequestBody FarmerProfile updateData, Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Unauthorized");
        }
        Optional<FarmerProfile> farmerOpt = farmerRepo.findByPhone(principal.getName());
        if (farmerOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Profile not found");
        }
        
        FarmerProfile target = farmerOpt.get();
        
        // Update fields if present in input
        if (updateData.getName() != null) target.setName(updateData.getName());
        if (updateData.getState() != null) target.setState(updateData.getState());
        if (updateData.getLandSize() != null) target.setLandSize(updateData.getLandSize());
        if (updateData.getCropType() != null) target.setCropType(updateData.getCropType());
        if (updateData.getAge() != null) target.setAge(updateData.getAge());
        if (updateData.getIncome() != null) target.setIncome(updateData.getIncome());
        if (updateData.getCategory() != null) target.setCategory(updateData.getCategory());
        
        // Auto-detect profile completion status
        if (target.getState() != null && !target.getState().trim().isEmpty() && !target.getState().equalsIgnoreCase("Not specified") &&
            target.getCropType() != null && !target.getCropType().trim().isEmpty() && !target.getCropType().equalsIgnoreCase("Not specified") &&
            target.getLandSize() != null && target.getLandSize() > 0 &&
            target.getAge() != null && target.getAge() > 0 &&
            target.getIncome() != null && target.getIncome() >= 0 &&
            target.getCategory() != null && !target.getCategory().trim().isEmpty()) {
            target.setProfileCompleted(true);
        } else {
            target.setProfileCompleted(false);
        }
        
        target.setUpdatedAt(java.time.LocalDateTime.now());
        FarmerProfile saved = farmerRepo.save(target);
        
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("user", saved);
        response.put("message", "Profile updated successfully");
        return ResponseEntity.ok(response);
    }
}
