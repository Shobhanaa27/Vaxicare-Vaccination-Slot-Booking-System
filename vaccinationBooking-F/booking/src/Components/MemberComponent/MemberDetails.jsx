import React, { useEffect, useState } from "react";
import { getMemberByUsername } from "../../Services/MemberService";
import "bootstrap/dist/css/bootstrap.min.css";

const styles = {
  body: {
    backgroundColor: "#f8f9fa",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    overflow: "hidden",
  },
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "80vh",
  },
  card: {
    width: "100%",
    maxWidth: "500px",
    backgroundColor: "#ffffff",
    borderRadius: "15px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    padding: "25px",
    fontSize: "1rem",
  },
  header: {
    fontSize: "1.8rem",
    fontWeight: "bold",
    color: "#00A6A6",
    borderBottom: "2px solid #ddd",
    paddingBottom: "10px",
    marginBottom: "15px",
    textAlign: "center",
  },
  detailList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    padding: "0 10px",
  },
  detailItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    paddingBottom: "8px",
    borderBottom: "1px solid #eee",
  },
  icon: {
    fontSize: "1.4rem",
    color: "#007bff",
  },
  label: {
    fontWeight: "500",
    color: "#333",
  },
  value: {
    color: "#333",
  },
  title: {
    fontSize: "2rem",
    fontWeight: "bold",
    color: "#00A6A6",
  },
  hr: {
    border: "1px solid #00A6A6",
    width: "60%",
    margin: "10px auto",
    Color:"#00A6A6"
  },
  noData: {
    fontSize: "1rem",
    color: "#6c757d",
  },
};

const MemberDetails = () => {
  const [member, setMember] = useState(null);

  useEffect(() => {
    getMemberByUsername()
      .then((response) => {
        setMember(response.data);
      })
      .catch((error) => console.error("Error fetching member details:", error));
  }, []);

  return (
    <div style={styles.body}>
      <div className="text-center mt-4 mb-3">
        <h5 style={styles.title}>Your Profile</h5>
        <hr style={styles.hr} />
      </div>

      <div className="container" style={styles.container}>
        {member ? (
          <div style={styles.card}>
            <div style={styles.header}>
              <div>{member.memberName}</div>
              <div style={{ fontSize: "1rem", color: "#00A6A6" }}>
                Member
              </div>
            </div>

            <div style={styles.detailList}>
              <div style={styles.detailItem}>
                <span style={styles.icon}>📧</span>
                <a
                  href={`mailto:${member.email}`}
                  style={styles.value}
                >
                  {member.email}
                </a>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.icon}>📞</span>
                <span style={styles.value}>{member.mobile}</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.icon}>🏠</span>
                <span style={styles.value}>{member.address}</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.icon}>💼</span>
                <span style={styles.value}>{member.occupation}</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.icon}>🆔</span>
                <span style={styles.value}>{member.memberId}</span>
              </div>
              <div style={styles.detailItem}>
                <span style={styles.icon}>🔍</span>
                <span style={styles.value}>{member.status}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <p style={styles.noData}>No member details available.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MemberDetails;
