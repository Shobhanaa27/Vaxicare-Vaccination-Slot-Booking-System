import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAdminStatusByUsername } from "../../Services/MemberService";
import axios from "axios";
import Swal from "sweetalert2";

const AdminRegistration = () => {
    const [adminId, setAdminId] = useState("");
    const [adminName, setAdminName] = useState("");
    const [username, setUsername] = useState("");

    const navigate = useNavigate();
    const showAdminAlert = () => {
        Swal.fire({
            title: "Admin Already Registered",
            text: "The admin is already registered in the system.",
            icon: "warning",
            confirmButtonText: "OK",
            confirmButtonColor: "#3085d6",
        });
    };

    const checkStatus = async () => {
        try {
            const response = await getAdminStatusByUsername();
            if (response.data === true || response.data === false) {
                showAdminAlert();
                navigate("/AdminMenu");
            } else {
                setAdminId(adminId);
            }
        } catch (error) {
            console.error("Error checking admin status:", error);
        }
    };

    useEffect(() => {
        checkStatus();
        axios.get("http://localhost:9798/vbs/admin-id")
            .then(response => setAdminId(response.data))
            .catch(error => console.error("Error fetching Admin ID:", error));

        axios.get("http://localhost:9798/vbs/admin-me")
            .then(response => setUsername(response.data.username))
            .catch(error => console.error("Error fetching Username:", error));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newAdmin = { adminId, adminName, username };

        try {
            await axios.post("http://localhost:9798/vbs/admin", newAdmin);
            Swal.fire({
                title: "Success!",
                text: "Admin added successfully!",
                icon: "success",
                confirmButtonText: "OK",
                confirmButtonColor: "#28a745",
            });
        } catch (error) {
            console.error("Error adding admin:", error);
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center min-vh-100 p-3">
            <div className="w-100" style={{ maxWidth: "500px" }}>
                {/* Title inside the container */}
                

                <div className="card shadow-sm p-4" style={{ border: "none", backgroundColor: "#f8f9fa" }}>
                <h2 className="text-center mb-4" style={{ color: "#00A6A6",fontSize:"30px",fontWeight: "bold" }}>
                    Admin Registration
                </h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label
                                className="form-label"
                                style={{
                                    fontWeight: "bold", // Bold label
                                    color: "#00A6A6", // Custom label color
                                    display: "block", // Ensure the label is above the input field
                                    marginBottom: "8px", // Space between label and input
                                    textAlign: "left", // Align label to the left
                                }}
                            >
                                Admin ID
                            </label>
                            <input
                                type="text"
                                className="form-control p-2"
                                style={{
                                    border: "1px solid #ced4da",
                                    borderRadius: "4px",
                                }}
                                value={adminId}
                                readOnly
                            />
                        </div>

                        <div className="mb-4">
                            <label
                                className="form-label"
                                style={{
                                    fontWeight: "bold", // Bold label
                                    color: "#00A6A6", // Custom label color
                                    display: "block", // Ensure the label is above the input field
                                    marginBottom: "8px", // Space between label and input
                                    textAlign: "left", // Align label to the left
                                }}
                            >
                                Admin Name
                            </label>
                            <input
                                type="text"
                                className="form-control p-2"
                                style={{
                                    border: "1px solid #ced4da",
                                    borderRadius: "4px",
                                }}
                                value={adminName}
                                onChange={(e) => setAdminName(e.target.value)}
                                required
                            />
                        </div>

                        {/* Button container with smaller width and centered */}
                        <div className="d-flex justify-content-center mt-4">
                            <button
                                className="btn py-2"
                                type="submit"
                                style={{
                                    backgroundColor: "#00A6A6",
                                    border: "none",
                                    fontWeight: "500",
                                    fontSize: "1rem",
                                    width: "50%", // Reduced width of the button
                                }}
                            >
                                Register as Admin
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdminRegistration;
