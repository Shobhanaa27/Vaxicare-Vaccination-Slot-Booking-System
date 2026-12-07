import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { displayMemberById } from "../../Services/MemberService";

const AdminBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [members, setMembers] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedAttendance, setSelectedAttendance] = useState("");
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedStatus, setSelectedStatus] = useState("");
    const [selectedMemberId, setSelectedMemberId] = useState("");
    const [filteredBookings, setFilteredBookings] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:9798/vbs/admin/bookings")
            .then(response => {
                setBookings(response.data);
                setFilteredBookings(response.data); // default shows all
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching bookings:", error);
                setError("Failed to load bookings.");
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        bookings.forEach(booking => {
            if (booking.memberId && !members[booking.memberId]) {
                displayMemberById(booking.memberId)
                    .then(response => {
                        setMembers(prev => ({
                            ...prev,
                            [booking.memberId]: response.data
                        }));
                    })
                    .catch(error => console.error("Error fetching member details:", error));
            }
        });
    }, [bookings]);

    const toggleAttendance = (booking) => {
        const newAttendance = booking.bookingAttendance === 1 ? 0 : 1;
    
        axios
            .put(`http://localhost:9798/vbs/${booking.bookingId}/attendance?bookingAttendance=${newAttendance}`)
            .then((response) => {
                setBookings((prevBookings) =>
                    prevBookings.map((b) =>
                        b.bookingId === booking.bookingId ? { ...b, bookingAttendance: newAttendance } : b
                    )
                );
                setFilteredBookings((prevFiltered) =>
                    prevFiltered.map((b) =>
                        b.bookingId === booking.bookingId ? { ...b, bookingAttendance: newAttendance } : b
                    )
                );
            })
            .catch((error) => {
                console.error("Error updating attendance:", error);
            });
    };
    

    const handleFilter = () => {
        const filtered = bookings.filter(b => {
            const matchesDate = selectedDate ? b.date === selectedDate : true;
            const matchesStatus = selectedStatus !== "" ? b.bookingStatus.toString() === selectedStatus : true;
            const matchesMemberId = selectedMemberId ? b.memberId.toString() === selectedMemberId : true;
            const matchesAttendance = selectedAttendance !== "" ? b.bookingAttendance.toString() === selectedAttendance : true;
            return matchesDate && matchesStatus && matchesMemberId && matchesAttendance;
        });
        setFilteredBookings(filtered);
    };
    
    const handleReset = () => {
        setSelectedDate("");
        setSelectedStatus("");
        setSelectedMemberId("");
        setSelectedAttendance("");
        setFilteredBookings(bookings);
    };
    

    return (
        <div className="text-center">
            <div>
                <h2 className="text-center">Bookings for Your Centre</h2>
                <hr style={{ height: "3px", borderWidth: 0, color: "yellow", backgroundColor: "white" }} />

                {/* Filter UI */}
                <div className="mb-3 d-flex align-items-center gap-3 justify-content-center flex-wrap">
                    <div className="d-flex align-items-center gap-2">
                        <label htmlFor="filterDate" className="form-label mb-0"><strong>Filter by Date:</strong></label>
                        <input
                            type="date"
                            id="filterDate"
                            className="form-control"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            style={{ maxWidth: "200px" }}
                        />
                    </div>

                    <div className="d-flex align-items-center gap-2">
                        <label htmlFor="filterStatus" className="form-label mb-0"><strong>Filter by Status:</strong></label>
                        <select
                            id="filterStatus"
                            className="form-select"
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value)}
                            style={{ maxWidth: "200px" }}
                        >
                            <option value="">All</option>
                            <option value="0">Not Granted</option>
                            <option value="1">Granted</option>
                            <option value="2">Rejected</option>
                        </select>
                    </div>

                    <div className="d-flex align-items-center gap-2">
                        <label htmlFor="filterMemberId" className="form-label mb-0"><strong>Filter by Member ID:</strong></label>
                        <input
                            type="text"
                            id="filterMemberId"
                            className="form-control"
                            value={selectedMemberId}
                            onChange={(e) => setSelectedMemberId(e.target.value)}
                            style={{ maxWidth: "150px" }}
                            placeholder="Enter Member ID"
                        />
                    </div>

                    <div className="d-flex align-items-center gap-2">
    <label htmlFor="filterAttendance" className="form-label mb-0"><strong>Filter by Attendance:</strong></label>
    <select
        id="filterAttendance"
        className="form-select"
        value={selectedAttendance}
        onChange={(e) => setSelectedAttendance(e.target.value)}
        style={{ maxWidth: "200px" }}
    >
        <option value="">All</option>
        <option value="1">Present</option>
        <option value="0">Absent</option>
    </select>
</div>


                    <button className="btn btn-primary" onClick={handleFilter}>Filter</button>
                    <button className="btn btn-secondary" onClick={handleReset}>Reset</button>
                </div>

                {loading && <p>Loading bookings...</p>}
                {error && <p className="text-danger">{error}</p>}

                {filteredBookings.length > 0 ? (
                    <table className="table table-bordered">
                        <thead className="table-dark">
                            <tr>
                                <th>Booking ID</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Time</th>
                                <th>MemberId</th>
                                <th>Member Details</th>
                                <th>For Appointment</th>
                                <th>Attendance</th>

                            </tr>
                        </thead>
                        <tbody>
                            {filteredBookings.map((booking) => (
                                <tr key={booking.bookingId}>
                                    <td>{booking.bookingId}</td>
                                    <td>
                                        <button
                                            className={`btn mt-3 ${
                                                booking.bookingStatus === 0
                                                    ? "btn-warning"
                                                    : booking.bookingStatus === 1
                                                    ? "btn-success"
                                                    : "btn-danger"
                                            }`}
                                            disabled
                                        >
                                            {booking.bookingStatus === 0
                                                ? "Not Granted"
                                                : booking.bookingStatus === 1
                                                ? "Granted"
                                                : "Rejected"}
                                        </button>
                                    </td>
                                    <td>{booking.date}</td>
                                    <td>{booking.time}</td>
                                    <td>{booking.memberId}</td>
                                    <td>
                                        {members[booking.memberId] ? (
                                            <>
                                                <p><strong>Name:</strong> {members[booking.memberId].memberName}</p>
                                                <p><strong>Mobile:</strong> {members[booking.memberId].mobile}</p>
                                            </>
                                        ) : (
                                            "Loading..."
                                        )}
                                    </td>
                                    <td>
                                        <Link to={`/update-bookings/${booking.bookingId}`}>
                                            <button className="btn btn-info">View</button>
                                        </Link>
                                    </td>
                                    <td>
    <button
        onClick={() => toggleAttendance(booking)}
        className="btn"
        style={{
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            padding: 0,
            backgroundColor: booking.bookingAttendance === 1 ? "green" : "red",
            color: "white",
            fontWeight: "bold",
            fontSize: "1.2rem",
            border: "none"
        }}
    >
        {booking.bookingAttendance === 1 ? "P" : "A"}
    </button>
</td>


                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    !loading && <p>No bookings found.</p>
                )}
            </div>
        </div>
    );
};

export default AdminBookings;
