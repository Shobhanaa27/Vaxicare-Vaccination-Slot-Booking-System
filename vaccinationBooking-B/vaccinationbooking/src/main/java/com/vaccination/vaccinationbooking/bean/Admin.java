package com.vaccination.vaccinationbooking.bean;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "admin")
public class Admin {
    
    @Id
    private String adminId; // Primary key
    private String adminName;
    private String username; // Assigned in service layer
    private String status;


    public Admin() {
    }

    public Admin(String adminId, String adminName, String username,String status) {
        this.adminId = adminId;
        this.adminName = adminName;
        this.username = username;
        this.status = status;
    }

    public String getAdminId() {
        return adminId;
    }

    public void setAdminId(String adminId) {
        this.adminId = adminId;
    }

    public String getAdminName() {
        return adminName;
    }

    public void setAdminName(String adminName) {
        this.adminName = adminName;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }
    public String getStatus() {
        return status;
    }
    public void setStatus(String status) {
        this.status = status;
    }
}

