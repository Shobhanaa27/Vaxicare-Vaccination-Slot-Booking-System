import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./HealthCentreList.css"; 

const HealthCentreList = () => {
    const [centres, setCentres] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get("http://localhost:9798/vbs/healthcentres")
            .then(response => {
                setCentres(response.data);
            })
            .catch(error => {
                console.error("Error fetching health centres:", error);
            })
            .finally(() => setLoading(false));
    }, []);

    const showAlert = () => {
        Swal.fire({
            title: "Registration Required!",
            text: "Register yourself as a Member first. If done, proceed to book an appointment.",
            icon: "warning",
            confirmButtonText: "OK",
            confirmButtonColor: "#3085d6",
        });
    };

    const handleBookAppointment = (centreId) => {
        showAlert();
    };

    if (loading) return <p>Loading health centres...</p>;
    if (centres.length === 0) return <p>No health centres available.</p>;

    return (
        <div className="health-centre-container">
            <div className="health-centre-grid">
                {centres.map(centre => (
                    <div key={centre.centreId} className="health-centre-card">
                        <h3>{centre.centreName}</h3>
                        <p><strong>Location:</strong> {centre.centreAddress}</p>
                        <p><strong>Direction:</strong> <a href={centre.direction} target="_blank" rel="noopener noreferrer">View on Map</a></p>

                        <button className="health-centre-book-btn" onClick={() => handleBookAppointment(centre.centreId)}>
                            Book Appointment
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HealthCentreList;
