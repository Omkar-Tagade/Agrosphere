package com.agrosphere.backend.controller;

import com.agrosphere.backend.entity.Scheme;
import com.agrosphere.backend.service.MySchemeSyncService;
import com.agrosphere.backend.service.SchemeService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/schemes")
@CrossOrigin
public class SchemeController {

    private final SchemeService schemeService;

    private final MySchemeSyncService mySchemeSyncService;

    public SchemeController(
            SchemeService schemeService,
            MySchemeSyncService mySchemeSyncService) {

        this.schemeService = schemeService;
        this.mySchemeSyncService = mySchemeSyncService;
    }

    // 1️⃣ Get all schemes
    @GetMapping
    public List<Scheme> getAllSchemes() {
        return schemeService.getAllSchemes();
    }

    // 2️⃣ Get schemes by farmer data (simple filter)
    @GetMapping("/filter")
    public List<Scheme> getSchemesForFarmer(
            @RequestParam String state,
            @RequestParam String crop
    ) {
        return schemeService.getSchemesForFarmer(state, crop);
    }

    @PostMapping("/sync")
    public String syncSchemes() throws Exception {
        return mySchemeSyncService.syncFarmerSchemes();
    }

    @PostMapping("/sync-details")
    public String syncSchemeDetails() throws Exception {
        return mySchemeSyncService.syncSchemeDetails();
    }
}
