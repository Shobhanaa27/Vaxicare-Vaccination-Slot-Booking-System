package com.vaccination.vaccinationbooking.dao;

import com.vaccination.vaccinationbooking.bean.HealthCentre;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface HealthCentreRepository extends JpaRepository<HealthCentre, String> {

    @Query("SELECT MAX(h.centreId) FROM HealthCentre h")
    String getMaxCentreId();

    List<HealthCentre> findAllByAdminId(String adminId); // Updated method
}
