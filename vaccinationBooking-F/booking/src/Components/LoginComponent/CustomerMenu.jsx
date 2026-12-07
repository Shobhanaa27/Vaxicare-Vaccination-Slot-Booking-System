import React from "react";
import { Navbar, Nav, NavDropdown, Container, Card, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import HealthCentreList from "../HealthCentreComponent/HealthCentreList.jsx";

const CustomerMenu = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/LoginPage");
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
            />
            <span style={styles.brandName}>VaxiCare</span>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="customer-navbar" />
          <Navbar.Collapse id="customer-navbar">
            <Nav className="ms-auto d-flex align-items-center">
            <NavDropdown title={<><i className="bi bi-person-fill me-1"></i> <span className="fw-bold text-white">Member</span></>} id="member-dropdown" className="mx-3 fs-5">

  <NavDropdown.Item href="/member-reg">
    <i className="bi bi-person-plus me-2"></i>Member Registration
  </NavDropdown.Item>
  <NavDropdown.Item href="/det">
    <i className="bi bi-person-lines-fill me-2"></i>Profile Details
  </NavDropdown.Item>
</NavDropdown>

<NavDropdown title={<><i className="bi bi-person-fill me-1"></i> <span className="fw-bold text-white">Bookings</span></>} id="member-dropdown" className="mx-3 fs-5">

  <NavDropdown.Item href="/book">
    <i className="bi bi-plus-circle me-2"></i>Book Appointment
  </NavDropdown.Item>
  <NavDropdown.Item href="/list">
    <i className="bi bi-list-ul me-2"></i>Booking List
  </NavDropdown.Item>
</NavDropdown>

<Nav.Link
  onClick={handleLogout}
  className="text-white fw-bold mx-3 fs-5"
  style={{ cursor: "pointer" }}
>
  <i className="bi bi-box-arrow-right me-1"></i>Logout
</Nav.Link>

<Nav.Link className="fw-bold text-white mx-3 fs-5">
  <i className="bi bi-shield-check me-1"></i>Member
</Nav.Link>

            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Welcome Section */}
     {/* Welcome Section */}
     <Container className="mt-0 px-4">
        <Card className="border-0 shadow-sm" style={styles.card}>
          <Card.Body className="p-4">
            <Row className="align-items-center">
              <Col
                lg={8}
                className="d-flex flex-column"
                style={{ minHeight: "300px" }}
              >
                <div>
                  <h2 className="text-info fw-semibold mb-3">Welcome to Vaccination Booking</h2>
                  <p className="lead mb-4" style={styles.textColor}>
                    🩺 Book your vaccination appointments safely and easily.
                    Protect yourself and your loved ones by scheduling timely
                    vaccinations from trusted healthcare providers. Our system
                    offers a seamless and user-friendly experience to choose
                    preferred dates, times, and locations. Stay informed, stay
                    healthy—book your slot now and take a step towards better
                    immunity.
                  </p>
                </div>
              </Col>

              <Col lg={4} className="text-center d-flex align-items-center justify-content-center">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2785/2785482.png"
                  alt="Vaccination"
                  style={{ width: "280px", height: "190px", marginTop: '-150px' }}  // Moved logo up a bit
                  className="img-fluid"
                />
              </Col>
            </Row>
          </Card.Body>
        </Card>
      </Container>

      {/* Available Centers Section */}
      <Container className="px-4 mt-3" style={{ marginBottom: "60px" }}>
        <Card className="border-0 shadow-sm" style={styles.card}>
          <Card.Header className="py-3 text-white" style={styles.cardHeader}>
            <h4 className="mb-0">
              <i className="bi bi-hospital me-2"></i>
              Available Vaccination Centers
            </h4>
          </Card.Header>
          <Card.Body className="p-4">
            <HealthCentreList />
          </Card.Body>
        </Card>
      </Container>

      {/* Footer */}
      <footer style={styles.footer}>
        <Container>
          <Row className="align-items-center h-100">
            <Col className="text-center">
              <p className="mb-0">
                &copy; {new Date().getFullYear()} Vaccination Appointment Booking. All rights reserved.
              </p>
            </Col>
          </Row>
        </Container>
      </footer>
    </div>
  );
};

// Embedded CSS Styles
const styles = {
  container: {
    background: "linear-gradient(135deg, #f0f8ff 0%, #e6f2ff 100%)",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    paddingBottom: "60px"
  },
  navbar: {
    height: "90px",
    backgroundColor: "#00A6A6",
    color:"white", // Updated to match the login page color
  },
  logo: {
    width: "150px",
    height: "150px",
    marginRight: "10px"
  },
  brandName: {
    fontStyle: "italic"
  },
  logoutContainer: {
    backgroundColor: "#ffffff",
    borderRadius: "50px",
    padding: "0px 10px"
  },
  card: {
    borderRadius: "15px",
    background: "linear-gradient(to right, #ffffff, #f8f9fa)",
    width: "100%",
    margin: "0 auto"
  },
  textColor: {
    color: "#495057"
  },
  bookNowButton: {
    background: "linear-gradient(135deg, #00b4db, #0077b6)"
  },
  cardHeader: {
    background: "linear-gradient(135deg, #43cea2, #185a9d)",
    borderTopLeftRadius: "15px",
    borderTopRightRadius: "15px"
  },
  footer: {
    position: "fixed",
    bottom: 0,
    width: "100%",
    height: "60px",
    backgroundColor: "#343a40",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  }
};

export default CustomerMenu;
