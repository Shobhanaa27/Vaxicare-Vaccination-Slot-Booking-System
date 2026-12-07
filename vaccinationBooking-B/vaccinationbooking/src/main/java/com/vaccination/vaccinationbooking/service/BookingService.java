package com.vaccination.vaccinationbooking.service;

import com.vaccination.vaccinationbooking.bean.Booking;
import com.vaccination.vaccinationbooking.bean.Member;
import com.vaccination.vaccinationbooking.bean.Admin;
import com.vaccination.vaccinationbooking.bean.HealthCentre;
import com.vaccination.vaccinationbooking.dao.BookingRepository;
import com.vaccination.vaccinationbooking.dao.AdminRepository;
import com.vaccination.vaccinationbooking.dao.HealthCentreRepository;
import com.vaccination.vaccinationbooking.dao.MemberDao;
import com.vaccination.vaccinationbooking.dao.MemberRepository;
import com.vaccination.vaccinationbooking.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class BookingService {

    @Autowired
    private BookingRepository repository;

     @Autowired
    private MemberRepository memberRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private HealthCentreRepository healthCentreRepository;

    @Autowired
    private MemberDao memberDao; // Assuming this is used to fetch member details

    @Autowired
    private BookingUserService userService; // Service to get the logged-in user

    public List<Booking> getBookingsForAdmin() {
    // Fetch the logged-in user's username
    String username = userService.getUserId();
    System.out.println("Admin Username: " + username);

    // Find Admin record using username
    Admin admin = adminRepository.findByUsername(username);
    if (admin == null) {
        throw new RuntimeException("Admin not found for username: " + username);
    }

    // Fetch all HealthCentre records using AdminId
    List<HealthCentre> healthCentres = healthCentreRepository.findAllByAdminId(admin.getAdminId());
    if (healthCentres == null || healthCentres.isEmpty()) {
        throw new RuntimeException("No health centres found for AdminId: " + admin.getAdminId());
    }

    // Fetch bookings for all centres managed by the admin
    List<Booking> allBookings = new ArrayList<>();
    for (HealthCentre centre : healthCentres) {
        List<Booking> bookings = repository.findByCentreId(centre.getCentreId());
        if (bookings != null && !bookings.isEmpty()) {
            allBookings.addAll(bookings);
        }
    }

    return allBookings;
}

    
    public Booking saveBooking(Booking booking) {
        // Generate Booking ID
        String lastBookingId = repository.getMaxBookingId();
        String newBookingId = (lastBookingId == null) ? "B000001" : "B" + String.format("%06d", Integer.parseInt(lastBookingId.substring(1)) + 1);
        booking.setBookingId(newBookingId);

        // Get logged-in user's Member ID
        String userId = userService.getUserId();
        System.out.println("UserId: " + userId);
        Member member = memberDao.getMemberByUsername(userId);
        
        if (member == null) {
            throw new RuntimeException("Member not found for username: " + userId);
        }

        String memberId = member.getMemberId();
        System.out.println("MemberId: " + memberId);
        booking.setMemberId(memberId);

        // Save booking
        return repository.save(booking);
    }

    // Get all bookings
    public List<Booking> getAllBookings() {
        return repository.findAll();
    }

    public Booking getBookingById(String bookingId) {
        return repository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found with ID: " + bookingId));
    }


    public Booking updateBookingStatus(String bookingId, int newStatus) {
        Booking booking = repository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found with ID: " + bookingId));

        booking.setBookingStatus(newStatus); // Update status to 1 (Granted)
        return repository.save(booking);
    }


    public List<Booking> getBookingsByMember() {
        String userId = userService.getUserId();  // Fetch logged-in username
        System.out.println("UserId: " + userId);

        Member member = memberRepository.getMemberByUsername(userId);
        if (member == null) {
            throw new RuntimeException("Member not found for user: " + userId);
        }

        return repository.findByMemberId(member.getMemberId());
    }


    public Booking updateBookingAttendance(String bookingId, int bookingAttendance) {
        Booking booking = repository.findById(bookingId)
            .orElseThrow(() -> new RuntimeException("Booking not found with ID: " + bookingId));
        booking.setBookingAttendance(bookingAttendance);
        return repository.save(booking);
    }
    

}