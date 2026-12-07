import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import '../../LoginView.css';
import { ValidateUser } from '../../Services/LoginService';

const LoginPage = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const checkLogin = (e) => {
        e.preventDefault();
        ValidateUser(username, password).then((response) => {
            let category = String(response.data);
            alert(category);
            if (category === "Admin")
                navigate('/AdminMenu');
            else if (category === "Member")
                navigate('/CustomerMenu');
            else if (category === "Super Admin")
                navigate('/centre');
            else
                alert("Wrong Userid/Password");
        });
    }

    const registerNewUser = () => {
        navigate('/RegisterUser');
    }

    return (
        <div className="login-background" style={{ backgroundColor: "#f4fefc", minHeight: "100vh" }}>
            <div className="container d-flex justify-content-center align-items-center min-vh-100">
                <div className="card shadow-lg p-5 w-50" style={{ backgroundColor: "#ffffff", borderRadius: "12px" }}>
                    <h2 className="text-center mb-4" style={{ color: "#00A6A6", fontWeight: "bold" }}>Vaxicare Login</h2>

                    <form>
                        <div className="form-group mb-3 text-start">
                            <label className="fw-bold mb-1">Username:</label>
                            <input
                                placeholder="Enter username"
                                className="form-control"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>
                        <div className="form-group mb-4 text-start">
                            <label className="fw-bold mb-1">Password:</label>
                            <input
                                type="password"
                                placeholder="Enter password"
                                className="form-control"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <div className="d-flex justify-content-between">
                            <button
                                type="submit"
                                className="btn w-50 me-2"
                                onClick={(e) => checkLogin(e)}
                                style={{ backgroundColor: "#00A6A6", color: "#fff", fontWeight: "bold" }}
                            >
                                Login
                            </button>

                            <button
                                type="button"
                                className="btn w-50"
                                onClick={registerNewUser}
                                style={{ backgroundColor: "#00A6A6", color: "#fff", fontWeight: "bold" }}
                            >
                                Register User
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;