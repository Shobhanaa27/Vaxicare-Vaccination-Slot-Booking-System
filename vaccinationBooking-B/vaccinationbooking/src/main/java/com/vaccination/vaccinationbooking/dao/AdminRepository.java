package com.vaccination.vaccinationbooking.dao;

import com.vaccination.vaccinationbooking.bean.Admin;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface AdminRepository extends JpaRepository<Admin, String> {
    Admin findByUsername(String username);

    @Query("select status from Admin where username = ?1")
    public String getAdminStatusByUsername(String username);

    @Query("SELECT a FROM Admin a WHERE a.username = ?1")
    Admin getAdminByUsername(String username);
}
