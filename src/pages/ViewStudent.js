import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function ViewStudent() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/students/${id}`)
      .then((res) => res.json())
      .then((data) => setStudent(data))
      .catch((err) => console.error("Fetch error:", err));
  }, [id]);

  if (!student) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <h2>⏳ Loading student details...</h2>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🎓 Student Profile</h2>

        <p><strong>🆔 ID:</strong> {student.id}</p>
        <p><strong>👤 Name:</strong> {student.name}</p>
        <p><strong>🎂 Age:</strong> {student.age}</p>
        <p><strong>📘 Course:</strong> {student.course}</p>

        <Link to="/students" style={styles.backBtn}>
          ⬅ Back to List
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0px 6px 20px rgba(0,0,0,0.2)",
    width: "400px",
    textAlign: "left",
    animation: "fadeIn 0.5s ease-in-out",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
  backBtn: {
    display: "inline-block",
    marginTop: "20px",
    padding: "10px 15px",
    borderRadius: "10px",
    background: "linear-gradient(135deg, #36d1dc, #5b86e5)",
    color: "#fff",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default ViewStudent;
