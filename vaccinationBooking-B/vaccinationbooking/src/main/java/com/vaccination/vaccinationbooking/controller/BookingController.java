package com.vaccination.vaccinationbooking.controller;

import com.vaccination.vaccinationbooking.bean.Booking;
import com.vaccination.vaccinationbooking.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/vbs")
@CrossOrigin(origins = "http://localhost:3000")
public class BookingController {

    @Autowired
    private BookingService service;

    @PostMapping("/add")
public Booking addBooking(@RequestBody Booking booking) {
    return service.saveBooking(booking);
}


    @GetMapping("/all")
    public List<Booking> getAllBookings() {
        return service.getAllBookings();
    }

    @GetMapping("/admin/bookings")
    public List<Booking> getBookingsForAdmin() {
        return service.getBookingsForAdmin();
    }

    @GetMapping("/{bookingId}")
    public Booking getBookingById(@PathVariable String bookingId) {
        return service.getBookingById(bookingId);
    }

    @PutMapping("/{bookingId}/status")
public ResponseEntity<Booking> updateBookingStatus(
        @PathVariable String bookingId,
        @RequestParam int bookingStatus) {
    Booking updatedBooking = service.updateBookingStatus(bookingId, bookingStatus);
    return ResponseEntity.ok(updatedBooking);
}


    @GetMapping("/specificmember")
public List<Booking> getBookingsByMember() {
    return service.getBookingsByMember();
}

@PutMapping("/{bookingId}/attendance")
public ResponseEntity<Booking> updateBookingAttendance(
        @PathVariable String bookingId,
        @RequestParam int bookingAttendance) {
    Booking updatedBooking = service.updateBookingAttendance(bookingId, bookingAttendance);
    return ResponseEntity.ok(updatedBooking);
}





}
