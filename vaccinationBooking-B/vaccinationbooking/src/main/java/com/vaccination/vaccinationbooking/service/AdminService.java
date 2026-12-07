package com.vaccination.vaccinationbooking.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.vaccination.vaccinationbooking.bean.Admin;
import com.vaccination.vaccinationbooking.dao.AdminRepository;

@Service
public class AdminService {
    @Autowired
    private AdminRepository repository;

    public List<Admin> getAllAdmins() {
        return repository.findAll();
    }

    public void saveAdmin(Admin admin) {
        repository.save(admin);
    }

    public Admin getAdminById(String id) {
        return repository.findById(id).orElse(null);
    }

    public String generateAdminId() {
        // Custom logic for generating AdminId, modify as needed
        long count = repository.count();
        return "A" + (10000 + count + 1);
    }

    public String getAdminStatusByUsername(String username) {
        return repository.getAdminStatusByUsername(username);
    }

    public Admin getAdminByUsername(String username) {
        return repository.getAdminByUsername(username);
    }
}
