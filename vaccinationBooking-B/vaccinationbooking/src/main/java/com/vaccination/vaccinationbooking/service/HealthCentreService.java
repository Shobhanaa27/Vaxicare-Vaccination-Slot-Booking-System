package com.vaccination.vaccinationbooking.service;

import com.vaccination.vaccinationbooking.bean.HealthCentre;
import com.vaccination.vaccinationbooking.dao.HealthCentreRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class HealthCentreService {

    @Autowired
    private HealthCentreRepository repository;

    private String generateCentreId() {
        Long id = 0L;
        String val = repository.getMaxCentreId();
        if (val == null) {
            id = 10001L;
        } else {
            id = Long.parseLong(val.substring(1)); // Remove 'H' prefix
            id++;
        }
        return "H" + id; // Prefix for Health Centre
    }

    public HealthCentre addHealthCentre(HealthCentre healthCentre) {
        healthCentre.setCentreId(generateCentreId()); // Auto-generate centreId
        return repository.save(healthCentre);
    }

    public List<HealthCentre> getAllHealthCentres() {
        return repository.findAll();
    }

    public Optional<HealthCentre> getHealthCentreById(String centreId) {
        return repository.findById(centreId);
    }

    public HealthCentre updateHealthCentre(String centreId, HealthCentre updatedCentre) {
        return repository.findById(centreId).map(centre -> {
            centre.setCentreName(updatedCentre.getCentreName());
            centre.setCentreAddress(updatedCentre.getCentreAddress());
            centre.setAdminId(updatedCentre.getAdminId());
            centre.setCentreStatus(updatedCentre.getCentreStatus());
            return repository.save(centre);
        }).orElse(null);
    }
}
