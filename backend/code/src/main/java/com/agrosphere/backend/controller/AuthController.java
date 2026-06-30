package com.agrosphere.backend.controller;

import com.agrosphere.backend.dto.*;
import com.agrosphere.backend.entity.FarmerProfile;
import com.agrosphere.backend.repo.FarmerProfileRepository;
import com.agrosphere.backend.service.FarmerProfileService;
import com.agrosphere.backend.util.JwtTokenUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    private static final Logger log = LoggerFactory.getLogger(AuthController.class);

    @Autowired
    private FarmerProfileRepository farmerRepo;

    @Autowired
    private FarmerProfileService farmerService;

    @Autowired
    private JwtTokenUtil jwtTokenUtil;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        log.info("Login request received for mobile: {}", request.getMobileNumber());
        
        if (request.getMobileNumber() == null || request.getMobileNumber().trim().isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Mobile number is required");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }

        Optional<FarmerProfile> farmerOpt = farmerRepo.findByPhone(request.getMobileNumber());
        if (farmerOpt.isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Mobile number not registered");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }

        FarmerProfile farmer = farmerOpt.get();
        String token = jwtTokenUtil.generateToken(farmer.getPhone());
        return ResponseEntity.ok(new LoginResponse(token, farmer));
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        log.info("Registration request received for mobile: {}", request.getPhone());

        if (request.getPhone() == null || request.getPhone().trim().isEmpty()) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Mobile number is required");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }

        if (farmerRepo.findByPhone(request.getPhone()).isPresent()) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Mobile number already registered");
            return ResponseEntity.status(HttpStatus.CONFLICT).body(error);
        }

        if (request.getEmail() != null && !request.getEmail().trim().isEmpty()) {
            if (farmerRepo.findByEmail(request.getEmail()).isPresent()) {
                Map<String, String> error = new HashMap<>();
                error.put("message", "Email already registered");
                return ResponseEntity.status(HttpStatus.CONFLICT).body(error);
            }
        }

        FarmerProfile farmer = new FarmerProfile();
        farmer.setName(request.getName());
        farmer.setPhone(request.getPhone());
        farmer.setEmail(request.getEmail());
        farmer.setState("Not specified");
        farmer.setLandSize(0.0);
        farmer.setCropType("Not specified");
        farmer.setAge(0);
        farmer.setIncome(0.0);
        farmer.setCategory("Not specified");
        farmer.setProfileCompleted(false);

        FarmerProfile saved = farmerService.registerFarmer(farmer);
        String token = jwtTokenUtil.generateToken(saved.getPhone());
        
        return ResponseEntity.status(HttpStatus.CREATED).body(new LoginResponse(token, saved));
    }
}
