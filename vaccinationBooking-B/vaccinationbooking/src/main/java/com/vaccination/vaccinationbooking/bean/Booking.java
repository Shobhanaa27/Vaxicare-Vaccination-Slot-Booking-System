package com.vaccination.vaccinationbooking.bean;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "booking")
public class Booking {

    @Id
    private String bookingId;
    
    private String memberId;
    private String centreId;
    
    private LocalDate date;
    private LocalTime time;
    
    private Integer bookingStatus = 0; // Default to 0//1->Granted 2->Rejected 0->Not Granted

    public Integer getBookingAttendance() {
        return bookingAttendance;
    }

    public void setBookingAttendance(Integer bookingAttendance) {
        this.bookingAttendance = bookingAttendance;
    }

    private Integer bookingAttendance = 0; // 0 = Not Marked, 1 = Present, 2 = Absent

    public Booking() {}

    public Booking(String bookingId, String memberId, String centreId, LocalDate date, LocalTime time, Integer bookingStatus) {
        this.bookingId = bookingId;
        this.memberId = memberId;
        this.centreId = centreId;
        this.date = date;
        this.time = time;
        this.bookingStatus = bookingStatus;
    }

    // Getters and Setters
    public String getBookingId() {
        return bookingId;
    }

    public void setBookingId(String bookingId) {
        this.bookingId = bookingId;
    }

    public String getMemberId() {
        return memberId;
    }

    public void setMemberId(String memberId) {
        this.memberId = memberId;
    }

    public String getCentreId() {
        return centreId;
    }

    public void setCentreId(String centreId) {
        this.centreId = centreId;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public LocalTime getTime() {
        return time;
    }

    public void setTime(LocalTime time) {
        this.time = time;
    }

    public Integer getBookingStatus() {
        return bookingStatus;
    }

    public void setBookingStatus(Integer bookingStatus) {
        this.bookingStatus = bookingStatus;
    }
}

