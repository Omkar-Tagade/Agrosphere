package com.agrosphere.backend.dto;

import com.agrosphere.backend.entity.FarmerProfile;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LoginResponse {
    private String token;
    private FarmerProfile user;
}
