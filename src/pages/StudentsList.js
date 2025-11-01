import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Students() {
  const [students, setStudents] = useState([]);

  // Fetch all students
  useEffect(() => {
    fetch("http://localhost:5000/api/students")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  // Delete student
  const handleDelete = async (id) => {
    if (!window.confirm("⚠️ Are you sure you want to delete this student?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/students/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setStudents(students.filter((student) => student.id !== id));
        alert("✅ Student deleted successfully!");
      } else {
        alert("❌ Error deleting student");
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <div className="page">
      <div className="card" style={{ maxWidth: "900px", width: "100%" }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>
          📋 Student List
        </h2>

        <table className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length > 0 ? (
              students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>
                    <Link
                      to={`/view/${student.id}`}
                      style={{ textDecoration: "none", color: "#2575fc", fontWeight: "bold" }}
                    >
                      {student.name}
                    </Link>
                  </td>
                  <td>{student.age}</td>
                  <td>{student.course}</td>
                  <td className="actions">
                    <Link to={`/edit/${student.id}`} className="edit-btn">
                      ✏️ Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(student.id)}
                      className="delete-btn"
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
                  🚫 No students found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Students;
