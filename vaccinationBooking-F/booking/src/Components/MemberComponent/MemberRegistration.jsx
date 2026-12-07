import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import Swal from "sweetalert2";
import { saveMember, generateMemberId, getMemberStatusByUsername } from "../../Services/MemberService";

const MemberRegistration = () => {
    const [member, setMember] = useState({
        memberId: "",
        memberName: "",
        email: "",
        username: "",
        mobile: "",
        address: "",
        occupation: "",
        status: ""
    });

    const showMemberAlert = () => {
        Swal.fire({
            title: "Member Already Registered",
            text: "The Member is already registered in the system.",
            icon: "warning",
            confirmButtonText: "OK",
            confirmButtonColor: "#3085d6",
        });
    };

    const [newId, setNewId] = useState(0);
    let navigate = useNavigate();

    const setMemberId = () => {
        generateMemberId().then((response) => {
            setNewId(response.data);
        }).catch(error => console.error(error));
    };

    useEffect(() => {
        setMemberId();
    }, []);

    const checkStatus = () => {
        getMemberStatusByUsername().then(response => {
            if (response.data === true || response.data === false) {
                showMemberAlert();
                navigate("/CustomerMenu");
            } else {
                setMemberId();
            }
        });
    };

    useEffect(() => {
        checkStatus();
    }, []);

    const onChangeHandler = (event) => {
        const { name, value } = event.target;
        setMember(prev => ({ ...prev, [name]: value }));
    };

    const clearForm = () => {
        setMember({
            memberId: "",
            memberName: "",
            email: "",
            username: "",
            mobile: "",
            address: "",
            occupation: "",
            status: ""
        });
        setMemberId();
    };

    const memberSave = (event) => {
        event.preventDefault();
        const updatedMember = { ...member, memberId: newId };
        saveMember(updatedMember).then(() => {
            Swal.fire("Success", "Member Registered Successfully!", "success");
            clearForm();
            navigate('/CustomerMenu');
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
        border: "1px solid #ccc"
    };

    const buttonStyle = {
        backgroundColor: "#00A6A6",
        color: "white",
        width: "100%",
        padding: "10px",
        border: "none",
        borderRadius: "5px"
    };

    const formGroupStyle = {
        marginBottom: "15px"
    };

    return (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh" }}>
            <div style={{ boxShadow: "0 4px 8px rgba(0,0,0,0.2)", padding: "30px", width: "50%", borderRadius: "8px" }}>
                <h2 style={{ textAlign: "center", color: "#00A6A6", fontWeight: "bold", marginBottom: "25px" }}>
                    Member Registration
                </h2>
                <form>
                    <div style={formGroupStyle}>
                        <label style={labelStyle}>Member Id:</label>
                        <input style={inputStyle} placeholder="Member Id" name="memberId" value={newId} readOnly />
                    </div>

                    <div style={formGroupStyle}>
                        <label style={labelStyle}>Member Name:</label>
                        <input style={inputStyle} placeholder="Member Name" name="memberName" value={member.memberName} onChange={onChangeHandler} />
                    </div>

                    <div style={formGroupStyle}>
                        <label style={labelStyle}>Phone Number:</label>
                        <input style={inputStyle} placeholder="Phone Number" name="mobile" value={member.mobile} onChange={onChangeHandler} />
                    </div>

                    <div style={formGroupStyle}>
                        <label style={labelStyle}>Address:</label>
                        <input style={inputStyle} placeholder="Enter your Address" name="address" value={member.address} onChange={onChangeHandler} />
                    </div>

                    <div style={formGroupStyle}>
                        <label style={labelStyle}>Occupation:</label>
                        <input style={inputStyle} placeholder="Enter your Occupation" name="occupation" value={member.occupation} onChange={onChangeHandler} />
                    </div>
                </form>

                <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                    <button style={buttonStyle} type="submit" onClick={memberSave}>Register</button>
                    <button style={buttonStyle} type="button" onClick={clearForm}>Clear Form</button>
                </div>
            </div>
        </div>
    );
};

export default MemberRegistration;
