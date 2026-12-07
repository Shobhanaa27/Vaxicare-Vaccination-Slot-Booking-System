import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Navbar, Nav, Container,Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const HealthCentreForm = () => {
  const [centreName, setCentreName] = useState("");
  const [centreAddress, setCentreAddress] = useState("");
  const [adminId, setAdminId] = useState("");
  const [centreStatus] = useState(1);
  const [direction, setDirection] = useState("");
  const [adminList, setAdminList] = useState([]);
  const [hover, setHover] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [showUserCard, setShowUserCard] = useState(false);
  useEffect(() => {
    axios
      .get("http://localhost:9798/vbs/admin")
      .then((response) => setAdminList(response.data))
      .catch((error) => console.error("Error fetching admins:", error));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newCentre = { centreName, centreAddress, adminId, centreStatus, direction };

    try {
      await axios.post("http://localhost:9798/vbs/healthcentres", newCentre);
      Swal.fire({
        title: "Success!",
        text: "Health Centre added successfully!",
        icon: "success",
        confirmButtonText: "OK",
        confirmButtonColor: "#00A6A6",
      });
    } catch (error) {
      console.error("Error adding centre:", error);
    }
  };

  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/LoginPage");
  };

  // Fetch current user details when logo is clicked
  const handleLogoClick = () => {
    if (!showUserCard) {
      axios.get("http://localhost:9798/vbs/healthcentres/current-user")
        .then((response) => {
          setUserInfo(response.data);
          setShowUserCard(true);
        })
        .catch((error) => {
          console.error("Error fetching current user details:", error);
          setShowUserCard(false);
        });
    } else {
      setShowUserCard(false);
    }
  };

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <Navbar expand="lg" className="py-3 shadow" style={styles.navbar}>
        <Container fluid>
          <Navbar.Brand className="fw-bold fs-3 d-flex align-items-center text-white">
            <img
              src="/vaxicare_logo.png" // Correct path from 'public' folder
              alt="VaxiCare Logo"
              style={styles.logo}
               // On click, fetch user details
            />
            <span style={styles.brandName}>VaxiCare</span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="customer-navbar" />
          <Navbar.Collapse id="customer-navbar">
            <Nav className="ms-auto d-flex align-items-center">
              <Nav.Link
                onClick={handleLogout}
                className="text-white fw-bold mx-3 fs-5"
                style={styles.logoutLink}
              >
                <i className="bi bi-box-arrow-right me-1"></i>Logout
              </Nav.Link>
              <img
                src="logo.jpg"
                alt="Superadmin Logo"
                style={styles.superadminLogo}
                onClick={handleLogoClick} // On click, fetch user details
              />
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      

      {/* Health Centre Form */}
      <div style={styles.formContainer}>
        <div style={styles.cardStyle}>
          <h2 style={styles.titleStyle}>Add a Health Centre</h2>
          <form onSubmit={handleSubmit}>
            <label style={styles.labelStyle}>Centre Name:</label>
            <input
              type="text"
              value={centreName}
              onChange={(e) => setCentreName(e.target.value)}
              required
              style={styles.inputStyle}
            />

            <label style={styles.labelStyle}>Centre Address:</label>
            <input
              type="text"
              value={centreAddress}
              onChange={(e) => setCentreAddress(e.target.value)}
              required
              style={styles.inputStyle}
            />

            <label style={styles.labelStyle}>Admin:</label>
            <select
              value={adminId}
              onChange={(e) => setAdminId(e.target.value)}
              required
              style={styles.inputStyle}
            >
              <option value="">Select Admin</option>
              {adminList.map((admin) => (
                <option key={admin.adminId} value={admin.adminId}>
                  {admin.adminName} ({admin.adminId})
                </option>
              ))}
            </select>

            <label style={styles.labelStyle}>Direction Link:</label>
            <input
              type="text"
              value={direction}
              onChange={(e) => setDirection(e.target.value)}
              required
              style={styles.inputStyle}
            />

            <button
              type="submit"
              style={styles.buttonStyle}
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
            >
              Add Centre
            </button>
          </form>
        </div>
      </div>


      {showUserCard && userInfo && (
  <Card style={styles.userCard}>
  <Card.Body style={{ padding: "0" }}>
    <Card.Title style={{ 
      color: "#1A4B8C",
      marginBottom: "15px",
      display: "flex",
      flexDirection: "column", // Added for vertical stacking
      alignItems: "flex-start" // Align text to the start
    }}>
      <small style={{ color: "black", marginBottom: "10px",display: "flex",alignItems:"center",fontSize:"10px" }}>
        Welcome Super Admin!
      </small>
      <div style={{ display: "flex", alignItems: "center" }}>
        <i className="bi bi-person-circle me-2" style={{ fontSize: "1.5rem" }}></i>
        <span>Name : {userInfo.username || "User"}</span>
      </div>
    </Card.Title>
    <Card.Text style={{ margin: 0 }}>
      {userInfo.email && (
        <div style={{ 
          marginBottom: "12px",
          display: "flex",
          alignItems: "center"
        }}>
          <i className="bi bi-envelope me-2"></i>
          <span>Email : {userInfo.email}</span>
        </div>
      )}
      {userInfo.role && (
        <div style={{ display: "flex", alignItems: "center" }}>
          <i className="bi bi-person-badge me-2"></i>
          <span>Role: Super Admin</span>
        </div>
      )}
    </Card.Text>
  </Card.Body>
</Card>

)}
    </div>
  );
};

const styles = {
  container: {
    background: "linear-gradient(135deg, #f0f8ff 0%, #e6f2ff 100%)",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    paddingBottom: "60px",
  },
  navbar: {
    height: "90px",
    backgroundColor: "#00A6A6",
    color: "white",
  },
  logo: {
    width: "150px",
    height: "150px",
    marginRight: "10px",
    cursor: "pointer",
  },
  brandName: {
    fontStyle: "italic",
  },
  superadminLogo: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    marginLeft: "10px",
    cursor: "pointer",
  },
  logoutLink: {
    fontWeight: "bold", // Make the Logout text bolder
    color: "white", // Keep the logout link white
    cursor: "pointer",
  },
  formContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#f7fdfd",
  },
  cardStyle: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0, 166, 166, 0.2)",
    width: "50%",
  },
  titleStyle: {
    color: "#00A6A6",
    textAlign: "center",
    marginBottom: "20px",
    fontWeight: "bold",
  },
  labelStyle: {
    fontWeight: "bold",
    color: "#00A6A6",
    marginBottom: "5px",
    display: "block",
    textAlign: "left",
  },
  inputStyle: {
    padding: "7px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "16px",
    marginBottom: "15px",
    width: "100%",
  },
  buttonStyle: {
    backgroundColor: "#00A6A6",
    color: "white",
    border: "none",
    padding: "12px 20px",
    fontSize: "16px",
    fontWeight: "bold",
    borderRadius: "6px",
    width: "30%",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  },
 // Update your userCard styles to:
userCard: {
  position: "fixed",
  top: "100px", // Increased from 90px to add more space below navbar
  right: "20px",
  backgroundColor: "white",
  padding: "20px", // Increased padding
  borderRadius: "8px",
  boxShadow: "0 4px 20px rgba(0, 166, 166, 0.3)",
  zIndex: 1000,
  width: "280px", // Slightly wider
  marginTop: "10px", // Additional spacing
},
};

export default HealthCentreForm;
