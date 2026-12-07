package com.vaccination.vaccinationbooking.dao;

import com.vaccination.vaccinationbooking.bean.BookingUser;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
public interface BookingUserRepository extends JpaRepository<BookingUser, String> {

}
