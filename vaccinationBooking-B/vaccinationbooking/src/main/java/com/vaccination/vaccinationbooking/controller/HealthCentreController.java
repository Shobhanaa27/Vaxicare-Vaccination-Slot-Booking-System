package com.vaccination.vaccinationbooking.controller;

import com.vaccination.vaccinationbooking.bean.HealthCentre;
import com.vaccination.vaccinationbooking.service.HealthCentreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.vaccination.vaccinationbooking.service.BookingUserService;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/vbs/healthcentres")
@CrossOrigin(origins = "http://localhost:3000")
public class HealthCentreController {

    @Autowired
    private HealthCentreService service;

    @Autowired
    private BookingUserService bookingUserService;

    @GetMapping("/current-user")
    public ResponseEntity<Map<String, String>> getCurrentUserDetails() {
        Map<String, String> userInfo = new HashMap<>();
        userInfo.put("username", bookingUserService.getUserId());
        userInfo.put("email", bookingUserService.getEmail());
        return ResponseEntity.ok(userInfo);
    }

    // Add a new health centre
    @PostMapping
    public ResponseEntity<HealthCentre> addHealthCentre(@RequestBody HealthCentre healthCentre) {
        return ResponseEntity.ok(service.addHealthCentre(healthCentre));
    }

    // Get all health centres
    @GetMapping
    public ResponseEntity<List<HealthCentre>> getAllHealthCentres() {
        return ResponseEntity.ok(service.getAllHealthCentres());
    }

    // Get a health centre by ID
    @GetMapping("/{centreId}")
    public ResponseEntity<HealthCentre> getHealthCentreById(@PathVariable String centreId) {
        Optional<HealthCentre> centre = service.getHealthCentreById(centreId);
        return centre.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    // Update a health centre
    @PutMapping("/{centreId}")
    public ResponseEntity<HealthCentre> updateHealthCentre(@PathVariable String centreId, @RequestBody HealthCentre updatedCentre) {
        HealthCentre updated = service.updateHealthCentre(centreId, updatedCentre);
        return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
    }
}
