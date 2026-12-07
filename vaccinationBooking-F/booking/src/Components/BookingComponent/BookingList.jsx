import React, { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

const BookingList = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [centreNames, setCentreNames] = useState({});
    const [memberDetails, setMemberDetails] = useState({}); // New

    useEffect(() => {
        axios.get("http://localhost:9798/vbs/specificmember")
            .then(response => setBookings(response.data))
            .catch(error => console.error("Error fetching bookings:", error))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        bookings.forEach(booking => {
            fetchCentreName(booking.centreId);
            fetchMemberDetail(booking.memberId);
        });
    }, [bookings]);

    const fetchCentreName = async (centreId) => {
        if (!centreId || centreNames[centreId]) return;

        try {
            const response = await axios.get(`http://localhost:9798/vbs/healthcentres/${centreId}`);
            setCentreNames(prev => ({ ...prev, [centreId]: response.data.centreName }));
        } catch (error) {
            console.error(`Error fetching centre name for ID ${centreId}:`, error);
            setCentreNames(prev => ({ ...prev, [centreId]: "Unknown Centre" }));
        }
    };

    const fetchMemberDetail = async (memberId) => {
        if (!memberId || memberDetails[memberId]) return;

        try {
            const response = await axios.get(`http://localhost:9798/vbs/member/${memberId}`);
            setMemberDetails(prev => ({ ...prev, [memberId]: response.data }));
        } catch (error) {
            //console.error(`Error fetching member details for ID ${memberId}:`, error);
            setMemberDetails(prev => ({ ...prev, [memberId]: { memberName: "Unknown", mobile: "N/A" } }));
        }
    };

    const handleDownloadTicketPDF = async (bookingId) => {
        try {
          const bookingRes = await axios.get(`http://localhost:9798/vbs/${bookingId}`);
          const booking = bookingRes.data;
          
          const [memberRes, centreRes] = await Promise.all([
            axios.get(`http://localhost:9798/vbs/member/${booking.memberId}`),
            axios.get(`http://localhost:9798/vbs/healthcentres/${booking.centreId}`)
          ]);
          
          const member = memberRes.data;
          const centre = centreRes.data;
          
          // Create PDF with landscape orientation for a ticket-like feel
          const doc = new jsPDF({
            orientation: "landscape",
            unit: "mm",
            format: "a5"
          });
          
          // Set background color for the entire page (light blue)
          doc.setFillColor(240, 248, 255);
          doc.rect(0, 0, doc.internal.pageSize.width, doc.internal.pageSize.height, "F");
          
          const pageWidth = doc.internal.pageSize.getWidth();
          const pageHeight = doc.internal.pageSize.getHeight();
          
          // Add decorative header banner
          doc.setFillColor(0, 166, 166); // Teal (#00A6A6)

          doc.rect(0, 0, pageWidth, 20, "F");
          
          // Add title to the banner
          doc.setTextColor(255, 255, 255);
          doc.setFontSize(16);
          doc.setFont("helvetica", "bold");
          doc.text("VACCINATION APPOINTMENT TICKET", pageWidth / 2, 12, { align: "center" });
          
          // Add a subtle divider line
          doc.setDrawColor(70, 130, 180);
          doc.setLineWidth(0.5);
          doc.line(15, 25, pageWidth - 15, 25);
          
        //   // Add medical icon (using Unicode)
        //   doc.setTextColor(70, 130, 180);
        //   doc.setFontSize(24);
        //   doc.text("💉", 20, 40);
          
          // Add booking details section
          let y = 35;
          
          // Two-column layout
          const leftCol = 40;
          const rightCol = pageWidth / 2 + 10;
          
          // Function to add field with label and value
          const addField = (x, label, value, isHighlighted = false) => {
            doc.setTextColor(70, 130, 180);
            doc.setFontSize(9);
            doc.setFont("helvetica", "bold");
            doc.text(label, x, y);
          
            doc.setTextColor(0, 0, 0);
            doc.setFontSize(11);
            isHighlighted ? doc.setFont("helvetica", "bold") : doc.setFont("helvetica", "normal");
          
            // ✅ Convert value to string before using it
            doc.text(String(value || "N/A"), x, y + 5);
          
            y += 12;
          };
          
          
          // Reset y position for columns
          y = 35;
          
          // Left column - Appointment details
          doc.setFontSize(12);
          doc.setTextColor(70, 130, 180);
          doc.setFont("helvetica", "bold");
          doc.text("APPOINTMENT DETAILS", leftCol, y);
          y += 8;
          
          addField(leftCol, "BOOKING ID", booking.bookingId);
          addField(leftCol, "DATE", formatDate(booking.date));
          addField(leftCol, "TIME", formatTime(booking.time));
          
          const statusText = booking.bookingStatus === 1 ? "CONFIRMED" : "PENDING";
          addField(leftCol, "STATUS", statusText, true);
          
          // Reset y for right column
          y = 35;
          
          // Right column - Patient & Center Info
          doc.setFontSize(12);
          doc.setTextColor(70, 130, 180);
          doc.setFont("helvetica", "bold");
          doc.text("PATIENT & CENTER INFO", rightCol, y);
          y += 8;
          
          addField(rightCol, "PATIENT NAME", member.memberName);
          addField(rightCol, "PATIENT ID", booking.memberId);
          addField(rightCol, "CONTACT", member.mobile);
          addField(rightCol, "HEALTHCARE CENTER", centre.centreName);
          addField(rightCol, "CENTER ID", booking.centreId);
          
        //   // Add QR code (simulated with a square)
        //   doc.setDrawColor(0);
        //   doc.setFillColor(240, 240, 240);
        //   doc.roundedRect(pageWidth - 45, 35, 30, 30, 2, 2, "FD");
        //   doc.setTextColor(100, 100, 100);
        //   doc.setFontSize(8);
        //   //doc.text("SCAN QR", pageWidth - 30, 70, { align: "center" });
          
          // Add footer with instructions
          doc.setDrawColor(70, 130, 180);
          doc.setLineWidth(0.5);
          doc.line(15, pageHeight - 25, pageWidth - 15, pageHeight - 25);
          
          doc.setTextColor(70, 130, 180);
          doc.setFontSize(9);
          doc.setFont("helvetica", "bold");
          doc.text("IMPORTANT", pageWidth / 2, pageHeight - 20, { align: "center" });
          
          doc.setTextColor(80, 80, 80);
          doc.setFontSize(8);
          doc.setFont("helvetica", "normal");
          doc.text("Please arrive 15 minutes before your appointment time. Bring a valid ID and this ticket.", 
                   pageWidth / 2, pageHeight - 15, { align: "center" });
          
          // Add dotted tear line
          doc.setDrawColor(150, 150, 150);
          doc.setLineDashPattern([1, 1], 0);
          doc.line(10, 25, 10, pageHeight - 10);
          
        //   // Add stylish watermark-like decoration
        //   doc.setTextColor(245, 245, 245);
        //   doc.setFontSize(60);
        //   doc.setFont("helvetica", "bold");
        //   doc.text("VACCINE", pageWidth / 2, pageHeight / 2, { 
        //     align: "center",
        //     angle: 45
        //   });

        // Load image from public folder and add to PDF
const logoImg = await fetch('/vaxicare_logo.png')
.then(res => res.blob())
.then(blob => new Promise((resolve) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.readAsDataURL(blob);
}));

// Draw the logo at top-left corner
doc.addImage(logoImg, 'PNG', 10, 5, 20, 15); // (image, format, x, y, width, height)

          
          // Helper functions for date and time formatting
          function formatDate(dateStr) {
            try {
              const date = new Date(dateStr);
              return date.toLocaleDateString('en-US', { 
                weekday: 'short', 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
              });
            } catch (e) {
              return dateStr;
            }
          }
          
          function formatTime(timeStr) {
            try {
              // Assuming timeStr is in HH:MM format
              const [hours, minutes] = timeStr.split(':');
              const time = new Date();
              time.setHours(parseInt(hours));
              time.setMinutes(parseInt(minutes));
              return time.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit'
              });
            } catch (e) {
              return timeStr;
            }
          }
          
          doc.save(`Vaccination Ticket ${booking.bookingId}.pdf`);
          
          console.log("Ticket PDF generated successfully");
          return true;
        } catch (error) {
          console.error("Error generating PDF ticket:", error);
          alert("Failed to download ticket. Please try again later.");
          return false;
        }
      };

    if (loading) return <p>Loading bookings...</p>;
    if (bookings.length === 0) return <p>No bookings found.</p>;

    return (
        <Container className="mt-4" style={{ maxWidth: "1300px" }}>
          <h3 className="text-center mb-4 text-primary" style={{ marginTop: "10px", position: "absolute", zIndex: "3", top: "20px" }}>
                My Appointments
            </h3>
            <Row className="justify-content-center">
                {bookings.map((booking) => (
                    <Col key={booking.bookingId} md={4} lg={3}>
                        <Card className="shadow border-0 rounded p-3" style={{ height: "100%", minWidth: "280px" }}>
                            <Card.Body>
                                <Card.Title className="fw-bold text-primary">
                                    Booking ID: {booking.bookingId}
                                </Card.Title>
                                <Button
                                    className={`w-100 mb-3 ${booking.bookingStatus === 1 ? "btn-success" : "btn-danger"}`}
                                    disabled
                                >
                                    {booking.bookingStatus === 1 ? "Granted" : "Not Granted"}
                                </Button>
                                <Card.Text><strong>Health Centre:</strong> {centreNames[booking.centreId] || "Fetching..."}</Card.Text>
                                <Card.Text><strong>Date:</strong> {booking.date}</Card.Text>
                                <Card.Text><strong>Time:</strong> {booking.time}</Card.Text>

                                {booking.bookingStatus === 1 && (
    <Button className="btn btn-primary mt-2 w-100" onClick={() => handleDownloadTicketPDF(booking.bookingId)}>
        Download Ticket (PDF)
    </Button>
)}

                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default BookingList;
