import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import '../../LoginView.css';
import { registerNewUser } from "../../Services/LoginService";
import Swal from "sweetalert2";

const RegisterUser = () => {
    const [expenseUser, setExpenseUser] = useState({
        username: "",
        password: "",
        email: "",
        category: "",
    });
    const [password2, setPassword2] = useState("");
    let navigate = useNavigate();

    const saveNewUser = (event) => {
        event.preventDefault();
        if (expenseUser.password.length < 3 || expenseUser.password.length > 5) {
            alert("Password must be between 5 to 10 characters long");
            return;
        }
        if (expenseUser.password === password2) {
            registerNewUser(expenseUser)
                .then((response) => {
                    Swal.fire({
                        title: "Success!",
                        text: "User is registered successfully... Go for login",
                        icon: "success",
                        confirmButtonText: "OK",
                        confirmButtonColor: "#28a745",
                    });
                    navigate("/LoginPage");
                })
                .catch((error) => {
                    console.error("Error registering user:", error);
                    alert("Registration failed. Please try again.");
                });
        } else {
            alert("Passwords are not matched");
            return;
        }
    };

    const onChangeHandler = (event) => {
        event.persist();
        const name = event.target.name;
        const value = event.target.value;
        setExpenseUser(values => ({ ...values, [name]: value }));
    };

    return (
        <div className="register-background" style={{ backgroundColor: "#f1f8f6" }}>
            <div className="container d-flex justify-content-center align-items-center min-vh-100">
                <div className="card shadow-lg p-4 w-50" style={{ backgroundColor: "#ffffff", borderRadius: "12px" }}>
                    <h2 className="text-center mb-4 text-success" style={{ fontWeight: "bold" }}>New User Registration</h2>

                    <form method="post">
                        <div className="form-group mb-3 text-start">
                            <label className="fw-bold">User Name:</label>
                            <input placeholder="username" name="username" className="form-control" value={expenseUser.username} onChange={(event) => onChangeHandler(event)} />
                        </div>
                        <div className="form-group mb-3 text-start">
                            <label className="fw-bold">Password:</label>
                            <input type="password" name="password" className="form-control" value={expenseUser.password} onChange={(event) => onChangeHandler(event)} />
                        </div>
                        <div className="form-group mb-3 text-start">
                            <label className="fw-bold">Retype/Confirm Password:</label>
                            <input type="password" name="password2" className="form-control" value={password2} onChange={(event) => setPassword2(event.target.value)} />
                        </div>
                        <div className="form-group mb-3 text-start">
                            <label className="fw-bold">User Email:</label>
                            <input placeholder="email" name="email" className="form-control" value={expenseUser.email} onChange={(event) => onChangeHandler(event)} />
                        </div>
                        <div className="form-group mb-3 text-start">
                            <label className="fw-bold">Select Category:</label>
                            <input list="types" name="category" className="form-control" value={expenseUser.category} onChange={(event) => onChangeHandler(event)} />
                            <datalist id="types">
                                <option value="Member" />
                                <option value="Admin" />
                                <option value="Super Admin" />
                            </datalist>
                        </div>

                        <div className="d-flex justify-content-between">
                            <button className="btn w-50 me-2" onClick={(e) => saveNewUser(e)} style={{ backgroundColor: "#20c997", color: "#fff", fontWeight: "bold" }}>Submit</button>
                            <button className="btn w-50" onClick={() => navigate("/LoginPage")} style={{ backgroundColor: "#20c997", color: "#fff", fontWeight: "bold" }}>Back to Login</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default RegisterUser;