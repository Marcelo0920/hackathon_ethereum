import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Fake validation - accept any non-empty credentials
    if (credentials.email && credentials.password) {
      localStorage.setItem("isAuthenticated", "true");
      navigate("/");
    } else {
      alert("Fill in both fields");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0A0A0A 0%, #111111 25%, #1a1a1a 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        position: "relative",
      }}
    >
      {/* Background pattern */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `
          radial-gradient(circle at 20% 80%, rgba(255, 203, 116, 0.03) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(255, 203, 116, 0.03) 0%, transparent 50%)
        `,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          background:
            "linear-gradient(145deg, rgba(47, 47, 47, 0.95) 0%, rgba(37, 37, 37, 0.95) 100%)",
          backdropFilter: "blur(20px)",
          padding: "3.5rem 3rem",
          borderRadius: "24px",
          width: "480px",
          maxWidth: "100%",
          boxShadow: `
          0 32px 64px rgba(0, 0, 0, 0.5),
          0 0 0 1px rgba(255, 203, 116, 0.1),
          inset 0 1px 0 rgba(255, 255, 255, 0.1)
        `,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Top accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "2px",
            background:
              "linear-gradient(90deg, transparent 0%, #FFCB74 50%, transparent 100%)",
          }}
        />

        {/* Header section */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div
            style={{
              width: "72px",
              height: "72px",
              background: "linear-gradient(135deg, #FFCB74 0%, #FFD994 100%)",
              borderRadius: "20px",
              margin: "0 auto 1.5rem auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 32px rgba(255, 203, 116, 0.3)",
              position: "relative",
            }}
          >
            <div
              style={{
                width: "32px",
                height: "32px",
                background: "#111111",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                fontSize: "1.2rem",
                color: "#FFCB74",
              }}
            >
              ES
            </div>
          </div>

          <h1
            style={{
              color: "#F6F6F6",
              fontSize: "2.25rem",
              fontWeight: "800",
              marginBottom: "0.5rem",
              letterSpacing: "-0.03em",
              lineHeight: "1.1",
            }}
          >
            Envíos Seguros
          </h1>

          <p
            style={{
              color: "rgba(246, 246, 246, 0.7)",
              fontSize: "1rem",
              margin: 0,
              fontWeight: "400",
              lineHeight: "1.5",
            }}
          >
            Plataforma de comercio seguro con blockchain
          </p>
        </div>

        <form onSubmit={handleLogin} style={{ marginBottom: "2rem" }}>
          <div style={{ marginBottom: "1.75rem" }}>
            <label
              style={{
                display: "block",
                color: "#F6F6F6",
                fontSize: "0.875rem",
                fontWeight: "600",
                marginBottom: "0.75rem",
                letterSpacing: "0.01em",
              }}
            >
              Correo electrónico
            </label>
            <input
              type="email"
              placeholder="admin@empresa.com"
              value={credentials.email}
              onChange={(e) =>
                setCredentials({ ...credentials, email: e.target.value })
              }
              style={{
                width: "100%",
                padding: "1rem 1.25rem",
                borderRadius: "12px",
                border: "1.5px solid rgba(255, 255, 255, 0.1)",
                backgroundColor: "rgba(246, 246, 246, 0.08)",
                backdropFilter: "blur(10px)",
                fontSize: "1rem",
                color: "#F6F6F6",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                boxSizing: "border-box",
                fontWeight: "400",
              }}
              onFocus={(e) => {
                e.target.style.border = "1.5px solid #FFCB74";
                e.target.style.backgroundColor = "rgba(255, 203, 116, 0.05)";
                e.target.style.boxShadow = "0 0 0 3px rgba(255, 203, 116, 0.1)";
              }}
              onBlur={(e) => {
                e.target.style.border = "1.5px solid rgba(255, 255, 255, 0.1)";
                e.target.style.backgroundColor = "rgba(246, 246, 246, 0.08)";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          <div style={{ marginBottom: "2.5rem" }}>
            <label
              style={{
                display: "block",
                color: "#F6F6F6",
                fontSize: "0.875rem",
                fontWeight: "600",
                marginBottom: "0.75rem",
                letterSpacing: "0.01em",
              }}
            >
              Contraseña
            </label>
            <input
              type="password"
              placeholder="••••••••••"
              value={credentials.password}
              onChange={(e) =>
                setCredentials({ ...credentials, password: e.target.value })
              }
              style={{
                width: "100%",
                padding: "1rem 1.25rem",
                borderRadius: "12px",
                border: "1.5px solid rgba(255, 255, 255, 0.1)",
                backgroundColor: "rgba(246, 246, 246, 0.08)",
                backdropFilter: "blur(10px)",
                fontSize: "1rem",
                color: "#F6F6F6",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                boxSizing: "border-box",
                fontWeight: "400",
              }}
              onFocus={(e) => {
                e.target.style.border = "1.5px solid #FFCB74";
                e.target.style.backgroundColor = "rgba(255, 203, 116, 0.05)";
                e.target.style.boxShadow = "0 0 0 3px rgba(255, 203, 116, 0.1)";
              }}
              onBlur={(e) => {
                e.target.style.border = "1.5px solid rgba(255, 255, 255, 0.1)";
                e.target.style.backgroundColor = "rgba(246, 246, 246, 0.08)";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "1rem 1.5rem",
              background: "linear-gradient(135deg, #FFCB74 0%, #FFD994 100%)",
              color: "#111111",
              border: "none",
              borderRadius: "12px",
              fontSize: "1rem",
              fontWeight: "600",
              cursor: "pointer",
              boxShadow: "0 4px 14px rgba(255, 203, 116, 0.4)",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              letterSpacing: "0.01em",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-1px)";
              e.target.style.boxShadow = "0 8px 25px rgba(255, 203, 116, 0.5)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 4px 14px rgba(255, 203, 116, 0.4)";
            }}
          >
            Acceder al Panel
          </button>
        </form>

        {/* Test credentials notice */}
        <div
          style={{
            padding: "1.25rem",
            backgroundColor: "rgba(255, 203, 116, 0.08)",
            borderRadius: "12px",
            border: "1px solid rgba(255, 203, 116, 0.15)",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "0.5rem",
            }}
          >
            <div
              style={{
                width: "20px",
                height: "20px",
                backgroundColor: "rgba(255, 203, 116, 0.2)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.75rem",
              }}
            >
              i
            </div>
            <span
              style={{
                color: "#FFCB74",
                fontSize: "0.875rem",
                fontWeight: "600",
              }}
            >
              Entorno de desarrollo
            </span>
          </div>
          <p
            style={{
              color: "rgba(255, 203, 116, 0.9)",
              margin: 0,
              fontSize: "0.875rem",
              lineHeight: "1.4",
            }}
          >
            Cualquier combinación de email y contraseña es válida para acceder
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
