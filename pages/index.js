import Link from "next/link";

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #e0e7ff, #f9fafb)",
        padding: "40px",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          width: "100%",
          padding: "40px",
          background: "white",
          borderRadius: "18px",
          boxShadow: "0 6px 24px rgba(0,0,0,0.1)",
          textAlign: "center",
        }}
      >
        {/* ✅ Highlighted Title */}
        <h1
          style={{
            fontSize: "36px",
            fontWeight: "900",
            marginBottom: "16px",
            background: "linear-gradient(90deg, #4f46e5, #9333ea)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textTransform: "uppercase",
            letterSpacing: "2px",
          }}
        >
          Welcome to School Portal
        </h1>

        <p
          style={{
            fontSize: "18px",
            color: "#374151",
            marginBottom: "40px",
          }}
        >
          Manage your schools effortlessly — Add new schools and explore the
          complete list in one place.
        </p>

        {/* ✅ Buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <Link href="/addSchool">
            <button
              style={{
                padding: "14px 32px",
                background: "linear-gradient(90deg, #4f46e5, #6366f1)",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                fontSize: "18px",
                fontWeight: "bold",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                transition: "transform 0.2s, background 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              ➕ Add a New School
            </button>
          </Link>

          <Link href="/showSchools">
            <button
              style={{
                padding: "14px 32px",
                background: "linear-gradient(90deg, #10b981, #34d399)",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                fontSize: "18px",
                fontWeight: "bold",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                transition: "transform 0.2s, background 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              📚 View Schools List
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
