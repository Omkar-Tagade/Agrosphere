package com.agrosphere.backend.service;

import com.agrosphere.backend.entity.FarmerProfile;
import com.agrosphere.backend.repo.FarmerProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class FarmerProfileService {

    @Autowired
    private FarmerProfileRepository farmerRepo;



    public FarmerProfile registerFarmer(FarmerProfile farmer) {
        // If email is provided, check if a profile already exists with that email
        if (farmer.getEmail() != null && !farmer.getEmail().trim().isEmpty()) {
            Optional<FarmerProfile> existingByEmail = farmerRepo.findByEmail(farmer.getEmail());
            if (existingByEmail.isPresent()) {
                FarmerProfile profileToUpdate = existingByEmail.get();
                updateProfileFields(profileToUpdate, farmer);
                return farmerRepo.save(profileToUpdate);
            }
        }

        // If phone is provided, check if a profile already exists with that phone
        if (farmer.getPhone() != null && !farmer.getPhone().trim().isEmpty()) {
            Optional<FarmerProfile> existingByPhone = farmerRepo.findByPhone(farmer.getPhone());
            if (existingByPhone.isPresent()) {
                FarmerProfile profileToUpdate = existingByPhone.get();
                updateProfileFields(profileToUpdate, farmer);
                return farmerRepo.save(profileToUpdate);
            }
        }



        return farmerRepo.save(farmer);
    }

    private void updateProfileFields(FarmerProfile target, FarmerProfile source) {
        if (source.getName() != null) target.setName(source.getName());
        if (source.getState() != null) target.setState(source.getState());
        if (source.getLandSize() != null) target.setLandSize(source.getLandSize());
        if (source.getCropType() != null) target.setCropType(source.getCropType());
        if (source.getPhone() != null) target.setPhone(source.getPhone());
        if (source.getEmail() != null) target.setEmail(source.getEmail());
        if (source.getAge() != null) target.setAge(source.getAge());
        if (source.getIncome() != null) target.setIncome(source.getIncome());
        if (source.getCategory() != null) target.setCategory(source.getCategory());
        if (source.getProfileCompleted() != null) target.setProfileCompleted(source.getProfileCompleted());
        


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
    }
}
