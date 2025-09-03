
"use client"; // Make it a client component

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    async function fetchSchools() {
      try {
        const res = await fetch("/api/getSchools");
        const data = await res.json();

        // Ensure the response is always an array
        if (Array.isArray(data)) {
          setSchools(data);
        } else if (Array.isArray(data.schools)) {
          setSchools(data.schools);
        } else {
          console.error("Invalid API response", data);
          setSchools([]);
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setSchools([]);
      }
    }

    fetchSchools();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f9fafb, #eef2ff)",
        padding: "40px 20px",
      }}
    >
      {/* Hero Section */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1
          style={{
            fontSize: "36px",
            fontWeight: "900",
            marginBottom: "10px",
            background: "linear-gradient(90deg, #4f46e5, #9333ea)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textTransform: "uppercase",
            letterSpacing: "2px",
          }}
        >
          📚 Schools List
        </h1>
        <p style={{ fontSize: "18px", color: "#4b5563" }}>
          Explore all registered schools below
        </p>
      </div>

      {/* Schools Grid */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "24px",
        }}
      >
        {schools.length === 0 ? (
          <p style={{ gridColumn: "1/-1", textAlign: "center" }}>No schools found.</p>
        ) : (
          schools.map((school) => (
            <div
              key={school.id}
              style={{
                background: "white",
                borderRadius: "16px",
                boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
                overflow: "hidden",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.08)";
              }}
            >
              <img
                src={`/schoolImages/${school.image}`}
                alt={school.name}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                }}
              />
              <div style={{ padding: "16px" }}>
                <h2
                  style={{
                    fontSize: "20px",
                    fontWeight: "700",
                    marginBottom: "6px",
                    color: "#111827",
                  }}
                >
                  {school.name}
                </h2>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#4b5563",
                    marginBottom: "4px",
                  }}
                >
                  {school.address}
                </p>
                <p style={{ fontSize: "14px", color: "#6b7280" }}>{school.city}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Navigation Buttons */}
      <div
        style={{
          marginTop: "40px",
          textAlign: "center",
          display: "flex",
          gap: "16px",
          justifyContent: "center",
        }}
      >
        <Link href="/">
          <button style={navButtonStyle}>⬅ Back to Home</button>
        </Link>
        <Link href="/addSchool">
          <button style={addButtonStyle}>➕ Add School</button>
        </Link>
      </div>
    </div>
  );
}

/* Styles */
const navButtonStyle = {
  padding: "12px 24px",
  backgroundColor: "#e5e7eb",
  color: "#111827",
  border: "none",
  borderRadius: "8px",
  fontSize: "15px",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "background 0.2s",
};

const addButtonStyle = {
  padding: "12px 24px",
  background: "linear-gradient(90deg, #4f46e5, #6366f1)",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontSize: "15px",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "transform 0.2s, background 0.2s",
};
