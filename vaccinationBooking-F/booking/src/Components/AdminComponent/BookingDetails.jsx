import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

const BookingDetails = () => {
    const { bookingId } = useParams();
    const navigate = useNavigate();
    const [booking, setBooking] = useState(null);
    const [centre, setCentre] = useState(null);

    const [member, setMember] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        axios.get(`http://localhost:9798/vbs/${bookingId}`)
            .then(response => {
                setBooking(response.data);
                const { memberId, centreId } = response.data;
    
                // Fetch member details
                if (memberId) {
                    axios.get(`http://localhost:9798/vbs/member/${memberId}`)
                        .then(res => setMember(res.data))
                        .catch(err => console.error("Error fetching member details:", err));
                }
    
                // Fetch centre name using centreId
                if (centreId) {
                    axios.get(`http://localhost:9798/vbs/healthcentres/${centreId}`)
                        .then(res => setCentre(res.data))
                        .catch(err => console.error("Error fetching centre details:", err));
                }
            })
            .catch(err => console.error("Error fetching booking:", err))
            .finally(() => setLoading(false));
    }, [bookingId]);
    
    const grantAppointment = () => {
        axios.put(`http://localhost:9798/vbs/${bookingId}/status?bookingStatus=1`)
            .then(response => {
                Swal.fire({
                    title: "Success!",
                    text: "Appointment Granted!",
                    icon: "success",
                    confirmButtonText: "OK",
                    confirmButtonColor: "#28a745",
                });
                setBooking(prev => ({ ...prev, bookingStatus: 1 })); // Update local state
            })
            .catch(error => {
                console.error("Error updating booking status:", error);
            });
    };

    const rejectAppointment = () => {
        axios.put(`http://localhost:9798/vbs/${bookingId}/status?bookingStatus=2`)
            .then(response => {
                Swal.fire({
                    title: "Rejected",
                    text: "Appointment has been rejected.",
                    icon: "info",
                    confirmButtonText: "OK",
                    confirmButtonColor: "#dc3545",
                });
                setBooking(prev => ({ ...prev, bookingStatus: 2 }));
            })
            .catch(error => {
                console.error("Error rejecting booking status:", error);
            });
    };
    
    

    if (loading) return <p>Loading booking details...</p>;
    if (!booking) return <p>Booking not found.</p>;

    return (
        <div className="container mt-4">
            <div>
                <h2 className="text-center">Booking Details</h2>
                <hr style={{height: "3px", borderWidth: 0, color: "yellow", backgroundColor: "white"}}/>
            <div className="card p-4 shadow">
                <p><strong>Booking ID:</strong> {booking.bookingId}</p>
                <p><strong>Status:</strong> {booking.bookingStatus === 1 ? "Granted" : "Not Granted"}</p>
                <p><strong>Date:</strong> {booking.date}</p>
                <p><strong>Time:</strong> {booking.time}</p>
                <p><strong>Centre Name:</strong> {centre ? centre.centreName : booking.centreId}</p>

                <h4 className="mt-3">Member Details</h4>
                    {member ? (
                        <div className="border p-3 rounded">
                            <p><strong>Name:</strong> {member.memberName}</p>
                            <p><strong>Username:</strong> {member.username}</p>
                            <p><strong>Email:</strong> {member.email}</p>
                            <p><strong>Address:</strong> {member.address}</p>
                            <p><strong>Mobile:</strong> {member.mobile}</p>
                            <p><strong>Occupation:</strong> {member.occupation}</p>
                        </div>
                    ) : (
                        <p>Loading member details...</p>
                    )}

{booking.bookingStatus === 0 && (
  <button className="btn btn-success mt-3" onClick={grantAppointment}>
    Grant Appointment
  </button>
)}

{booking.bookingStatus === 1 && (
  <div className="mt-3">
    <button className="btn btn-secondary me-2" disabled>
      Already Granted
    </button>
    <button className="btn btn-danger" onClick={rejectAppointment}>
      Reject Appointment
    </button>
  </div>
)}

{booking.bookingStatus === 2 && (
  <button className="btn btn-danger mt-3" disabled>
    Rejected
  </button>
)}

            </div>
            </div>
        </div>
    );
};

export default BookingDetails;
