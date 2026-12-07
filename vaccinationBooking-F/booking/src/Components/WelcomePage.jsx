import React from "react";


const Home = () => {
  const handleLogin = () => {
    window.location.href = "/LoginPage";
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #e3f2fd, #bbdefb)",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        padding: "60px 20px",
        position: "relative",
      }}
    >
      {/* Floating Logo */}
      <div
        style={{
          position: "absolute",
          top: "0px",
          zIndex: 2,
        }}
      >
        <div
          style={{
            width: "140px",
            height: "140px",
            borderRadius: "50%",
            backgroundImage: "url('/vaxicare_logo.png')",

            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            border: "4px solid #2196f3",
            boxShadow: "0 6px 16px rgba(33, 150, 243, 0.3)",
            margin: "0 auto",
          }}
        />
      </div>

      {/* Main Container */}
      <div
        style={{
          background: "#ffffff",
          marginTop: "100px",
          padding: "80px 40px 40px",
          borderRadius: "16px",
          boxShadow: "0 12px 28px rgba(0,0,0,0.12)",
          maxWidth: "1200px",
          width: "100%",
          textAlign: "center",
        }}
      >
        {/* Content Area */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "30px",
            marginBottom: "30px",
          }}
        >
          {/* Text Section */}
          <div style={{ flex: "2 1 400px", textAlign: "left" }}>
            <h1 style={{ color: "#0d47a1", fontSize: "32px", marginBottom: "20px", fontWeight: "700" }}>
              Welcome to Our Vaccination Appointment Booking Portal
            </h1>
            <p style={{ color: "#263238", fontSize: "17px", lineHeight: "1.7" }}>
              Get vaccinated with ease! Click below to access the portal — whether you're a Super Admin,
              Admin, or Member, booking and managing appointments is fast, secure, and hassle-free.
            </p>
          </div>

          {/* Doctor Image Section */}
          <div>
            <img
              src="/doc.png"
              alt="Doctor"
              style={{
                width: "200px",
                height: "auto",
                borderRadius: "12px",
                boxShadow: "0 12px 24px rgba(0,0,0,0.15)",
                border: "3px solid #e1f5fe",
              }}
            />
          </div>
        </div>

        {/* Login Button at Bottom */}
        <button
          onClick={handleLogin}
          style={{
            background: "linear-gradient(to right, #29b6f6, #0277bd)",
            border: "none",
            color: "#fff",
            fontSize: "17px",
            fontWeight: "bold",
            padding: "14px 35px",
            borderRadius: "28px",
            cursor: "pointer",
            boxShadow: "0 6px 15px rgba(33, 150, 243, 0.4)",
            transition: "transform 0.2s, box-shadow 0.2s",
            marginTop: "15px",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "translateY(-3px)";
            e.currentTarget.style.boxShadow = "0 10px 20px rgba(33, 150, 243, 0.5)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 6px 15px rgba(33, 150, 243, 0.4)";
          }}
        >
          Go To Login
        </button>
      </div>
    </div>
  );
};

export default Home;