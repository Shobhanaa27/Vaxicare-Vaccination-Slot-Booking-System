package com.vaccination.vaccinationbooking.dao;
import com.vaccination.vaccinationbooking.bean.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, String> {

    @Query("SELECT MAX(b.bookingId) FROM Booking b")
    String getMaxBookingId(); // Query to fetch the last bookingId

    List<Booking> findByCentreId(String centreId);

    List<Booking> findByMemberId(String memberId);
}