package com.vaccination.vaccinationbooking.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.vaccination.vaccinationbooking.bean.Admin;
import com.vaccination.vaccinationbooking.service.AdminService;
import com.vaccination.vaccinationbooking.service.BookingUserService;

@RestController
@RequestMapping("/vbs")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    @Autowired
    private BookingUserService userService;

    @Autowired
    private AdminService adminService;

    @GetMapping("/admin")
    public List<Admin> displayAllAdmins() {
        return adminService.getAllAdmins();
    }

    @PostMapping("/admin")
    public void saveAdmin(@RequestBody Admin admin) {
        String username = userService.getUserId();
        admin.setUsername(username);
        admin.setStatus("true"); // Ensuring status is always "true"
        System.out.println("Username: " + username);
        adminService.saveAdmin(admin);
    }

    @PutMapping("/admin")
    public void updateAdmin(@RequestBody Admin admin) {
        adminService.saveAdmin(admin);
    }

    @GetMapping("/admin/{id}")
    public Admin displayAdminById(@PathVariable String id) {
        return adminService.getAdminById(id);
    }

    @GetMapping("/admin-id")
    public String generateAdminId() {
        return adminService.generateAdminId();
    }

    @GetMapping("/admin-status")
public String getAdminStatusByUsername() {
    String username = userService.getUserId();
    //System.out.println("Fetching status for username: " + username);
    String status = adminService.getAdminStatusByUsername(username);
    //System.out.println("Admin Status: " + status);
    return status;
}
    @GetMapping("/admin-me")
    public Admin getAdminByUsername() {
        String username = userService.getUserId();
        return adminService.getAdminByUsername(username);
    }
}
