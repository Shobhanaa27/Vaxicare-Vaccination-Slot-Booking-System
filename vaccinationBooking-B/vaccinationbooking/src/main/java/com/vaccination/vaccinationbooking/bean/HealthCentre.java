package com.vaccination.vaccinationbooking.bean;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "healthcentre")
public class HealthCentre {
    @Id
    private String centreId; // Manually assigned
    private String centreName;
    private String centreAddress;
    private String adminId;
    private String direction;
    public String getDirection() {
        return direction;
    }

    public void setDirection(String direction) {
        this.direction = direction;
    }

    
    
    public HealthCentre(String centreId, String centreName, String centreAddress, String adminId, String direction,
            Integer centreStatus) {
        this.centreId = centreId;
        this.centreName = centreName;
        this.centreAddress = centreAddress;
        this.adminId = adminId;
        this.direction = direction;
        this.centreStatus = centreStatus;
    }

    public String getCentreId() {
        return centreId;
    }

    public void setCentreId(String centreId) {
        this.centreId = centreId;
    }

    public String getCentreName() {
        return centreName;
    }

    public void setCentreName(String centreName) {
        this.centreName = centreName;
    }

    public String getCentreAddress() {
        return centreAddress;
    }

    public void setCentreAddress(String centreAddress) {
        this.centreAddress = centreAddress;
    }

    public String getAdminId() {
        return adminId;
    }

    public void setAdminId(String adminId) {
        this.adminId = adminId;
    }

    public Integer getCentreStatus() {
        return centreStatus;
    }

    public void setCentreStatus(Integer centreStatus) {
        this.centreStatus = centreStatus;
    }

    public HealthCentre() {
        super();
    }

    private Integer centreStatus; // Can be 0 or 1

    

   

}

