import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const BookingForm = () => {
    const [booking, setBooking] = useState({
        memberId: "",
        centreId: "",
        date: "",
        time: "",
        bookingStatus: 0
    });

    const [healthCentres, setHealthCentres] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:9798/vbs/healthcentres")
            .then(response => {
                setHealthCentres(response.data);
            })
            .catch(error => console.error("Error fetching health centres:", error));
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBooking(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post("http://localhost:9798/vbs/add", booking)
            .then(response => {
                Swal.fire({
                    title: "Success!",
                    text: "Booking Successful!",
                    icon: "success",
                    confirmButtonText: "OK",
                    confirmButtonColor: "#28a745",
                });
                clearForm();
            })
            .catch(error => console.error("Error submitting booking:", error));
    };

    const clearForm = () => {
        setBooking({
            memberId: "",
            centreId: "",
            date: "",
            time: "",
            bookingStatus: 0
        });
    };

    const labelStyle = {
        display: "block",
        fontWeight: "bold",
        color: "#00A6A6",
        marginBottom: "5px",
        textAlign: "left"
    };

    const inputStyle = {
        width: "100%",
        padding: "8px",
        borderRadius: "4px",
        border: "1px solid #ccc",
        marginBottom: "15px"
    };

    const buttonContainerStyle = {
        display: "flex",
        justifyContent: "space-between",
        gap: "10px",
        marginTop: "20px"
    };

    const buttonStyle = {
        flex: 1,
        padding: "10px",
        borderRadius: "5px",
        border: "none",
        fontWeight: "bold"
    };

    return (
        <div className="container d-flex justify-content-center align-items-center min-vh-100">
            <div className="card shadow-lg p-4 w-50">
                <h2 className="text-center mb-4" style={{ color: "#00A6A6", fontWeight: "bold" }}>Book Your Vaccination</h2>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: "15px" }}>
                        <label style={labelStyle}>Health Centre</label>
                        <select
                            name="centreId"
                            value={booking.centreId}
                            onChange={handleChange}
                            required
                            style={inputStyle}
                        >
                            <option value="">Select Health Centre</option>
                            {healthCentres.map(centre => (
                                <option key={centre.centreId} value={centre.centreId}>
                                    {centre.centreName}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div style={{ marginBottom: "15px" }}>
                        <label style={labelStyle}>Date</label>
                        <input
                            type="date"
                            name="date"
                            value={booking.date}
                            onChange={handleChange}
                            required
                            style={inputStyle}
                        />
                    </div>

                    <div style={{ marginBottom: "15px" }}>
                        <label style={labelStyle}>Time</label>
                        <input
                            type="time"
                            name="time"
                            value={booking.time}
                            onChange={handleChange}
                            required
                            style={inputStyle}
                        />
                    </div>

                    <div style={buttonContainerStyle}>
                        <button type="submit" style={{ ...buttonStyle, backgroundColor: "#00A6A6", color: "#fff" }}>
                            Confirm Booking
                        </button>
                        <button type="button" onClick={clearForm} style={{ ...buttonStyle, backgroundColor: "#00A6A6", color: "#fff" }}>
                            Clear Form
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BookingForm;
