import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ethers } from "ethers";

const Business = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [businessData, setBusinessData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    taxId: "",
  });
  const [createdBusiness, setCreatedBusiness] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem("isAuthenticated");
    if (!auth) {
      navigate("/auth");
    } else {
      setIsAuthenticated(true);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/auth");
  };

  const handleCreateBusiness = (e) => {
    e.preventDefault();

    // Validate required fields
    if (!businessData.name || !businessData.email || !businessData.phone) {
      alert("Name, email, and phone are required");
      return;
    }

    // Create wallet with ethers.js
    const wallet = ethers.Wallet.createRandom();

    const businessWithWallet = {
      ...businessData,
      wallet: {
        address: wallet.address,
        privateKey: wallet.privateKey,
        mnemonic: wallet.mnemonic.phrase,
      },
      createdAt: new Date().toISOString(),
    };

    // Console log the wallet data as requested
    console.log("=== CREATED BUSINESS WALLET ===");
    console.log("Business Name:", businessData.name);
    console.log("Wallet Address:", wallet.address);
    console.log("Private Key:", wallet.privateKey);
    console.log("Mnemonic:", wallet.mnemonic.phrase);
    console.log("Full Business Data:", businessWithWallet);
    console.log("===============================");

    setCreatedBusiness(businessWithWallet);
    setShowCreateForm(false);
  };

  if (!isAuthenticated) return null;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #111111 0%, #1a1a1a 100%)",
        padding: "1rem",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "3rem",
          background: "linear-gradient(145deg, #2F2F2F 0%, #252525 100%)",
          padding: "1.5rem 2.5rem",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "3px",
            background: "linear-gradient(90deg, #FFCB74 0%, #FFD994 100%)",
          }}
        />

        <div>
          <h1
            style={{
              color: "#FFCB74",
              margin: 0,
              fontSize: "2rem",
              fontWeight: "700",
              letterSpacing: "-0.02em",
            }}
          >
            Envíos Seguros
          </h1>
          <p
            style={{
              color: "#F6F6F6",
              margin: "0.25rem 0 0 0",
              opacity: 0.8,
              fontSize: "0.9rem",
            }}
          >
            Panel de administración
          </p>
        </div>

        <button
          onClick={handleLogout}
          style={{
            padding: "0.75rem 1.5rem",
            background: "transparent",
            color: "#F6F6F6",
            border: "2px solid rgba(246, 246, 246, 0.3)",
            borderRadius: "12px",
            cursor: "pointer",
            fontSize: "0.9rem",
            fontWeight: "500",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.borderColor = "#FFCB74";
            e.target.style.color = "#FFCB74";
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = "rgba(246, 246, 246, 0.3)";
            e.target.style.color = "#F6F6F6";
          }}
        >
          Cerrar Sesión
        </button>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        {!showCreateForm && !createdBusiness && (
          <div
            style={{
              background: "linear-gradient(145deg, #2F2F2F 0%, #252525 100%)",
              padding: "4rem 3rem",
              borderRadius: "24px",
              textAlign: "center",
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "-50%",
                left: "-50%",
                width: "200%",
                height: "200%",
                background:
                  "radial-gradient(circle, rgba(255, 203, 116, 0.05) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />

            <div
              style={{
                width: "80px",
                height: "80px",
                background: "linear-gradient(135deg, #FFCB74 0%, #FFD994 100%)",
                borderRadius: "50%",
                margin: "0 auto 2rem auto",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "2rem",
              }}
            >
              🏢
            </div>

            <h2
              style={{
                color: "#F6F6F6",
                marginBottom: "1rem",
                fontSize: "2.5rem",
                fontWeight: "700",
                letterSpacing: "-0.02em",
              }}
            >
              Bienvenido a Envíos Seguros
            </h2>

            <p
              style={{
                color: "#F6F6F6",
                marginBottom: "3rem",
                fontSize: "1.2rem",
                opacity: 0.8,
                lineHeight: "1.6",
                maxWidth: "600px",
                margin: "0 auto 3rem auto",
              }}
            >
              Protege tus compras online con contratos inteligentes. Crea tu
              negocio y comenzá a ofrecer transacciones seguras a tus clientes.
            </p>

            <button
              onClick={() => setShowCreateForm(true)}
              style={{
                padding: "1.25rem 3rem",
                background: "linear-gradient(135deg, #FFCB74 0%, #FFD994 100%)",
                color: "#111111",
                border: "none",
                borderRadius: "16px",
                fontSize: "1.2rem",
                fontWeight: "600",
                cursor: "pointer",
                boxShadow: "0 12px 24px rgba(255, 203, 116, 0.4)",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow =
                  "0 16px 32px rgba(255, 203, 116, 0.5)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow =
                  "0 12px 24px rgba(255, 203, 116, 0.4)";
              }}
            >
              Crear Negocio
            </button>
          </div>
        )}

        {showCreateForm && (
          <div
            style={{
              background: "linear-gradient(145deg, #2F2F2F 0%, #252525 100%)",
              padding: "3rem",
              borderRadius: "24px",
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                background: "linear-gradient(90deg, #FFCB74 0%, #FFD994 100%)",
              }}
            />

            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <h2
                style={{
                  color: "#FFCB74",
                  fontSize: "2.2rem",
                  fontWeight: "700",
                  marginBottom: "0.5rem",
                  letterSpacing: "-0.02em",
                }}
              >
                Crear Tu Negocio
              </h2>
              <p
                style={{
                  color: "#F6F6F6",
                  opacity: 0.8,
                  fontSize: "1.1rem",
                }}
              >
                Completá los datos y te crearemos una billetera blockchain
                automáticamente
              </p>
            </div>

            <form onSubmit={handleCreateBusiness}>
              <div
                style={{
                  display: "grid",
                  gap: "1.5rem",
                  marginBottom: "3rem",
                  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                }}
              >
                <div>
                  <label
                    style={{
                      display: "block",
                      color: "#F6F6F6",
                      fontSize: "0.9rem",
                      fontWeight: "500",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Nombre del Negocio *
                  </label>
                  <input
                    type="text"
                    placeholder="Mi Empresa SRL"
                    value={businessData.name}
                    onChange={(e) =>
                      setBusinessData({ ...businessData, name: e.target.value })
                    }
                    style={{
                      width: "100%",
                      padding: "1rem",
                      borderRadius: "12px",
                      border: "2px solid transparent",
                      backgroundColor: "#F6F6F6",
                      fontSize: "1rem",
                      transition: "all 0.2s ease",
                      boxSizing: "border-box",
                    }}
                    onFocus={(e) =>
                      (e.target.style.border = "2px solid #FFCB74")
                    }
                    onBlur={(e) =>
                      (e.target.style.border = "2px solid transparent")
                    }
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      color: "#F6F6F6",
                      fontSize: "0.9rem",
                      fontWeight: "500",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Email Empresarial *
                  </label>
                  <input
                    type="email"
                    placeholder="contacto@miempresa.com"
                    value={businessData.email}
                    onChange={(e) =>
                      setBusinessData({
                        ...businessData,
                        email: e.target.value,
                      })
                    }
                    style={{
                      width: "100%",
                      padding: "1rem",
                      borderRadius: "12px",
                      border: "2px solid transparent",
                      backgroundColor: "#F6F6F6",
                      fontSize: "1rem",
                      transition: "all 0.2s ease",
                      boxSizing: "border-box",
                    }}
                    onFocus={(e) =>
                      (e.target.style.border = "2px solid #FFCB74")
                    }
                    onBlur={(e) =>
                      (e.target.style.border = "2px solid transparent")
                    }
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      color: "#F6F6F6",
                      fontSize: "0.9rem",
                      fontWeight: "500",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    placeholder="+591 70123456"
                    value={businessData.phone}
                    onChange={(e) =>
                      setBusinessData({
                        ...businessData,
                        phone: e.target.value,
                      })
                    }
                    style={{
                      width: "100%",
                      padding: "1rem",
                      borderRadius: "12px",
                      border: "2px solid transparent",
                      backgroundColor: "#F6F6F6",
                      fontSize: "1rem",
                      transition: "all 0.2s ease",
                      boxSizing: "border-box",
                    }}
                    onFocus={(e) =>
                      (e.target.style.border = "2px solid #FFCB74")
                    }
                    onBlur={(e) =>
                      (e.target.style.border = "2px solid transparent")
                    }
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      color: "#F6F6F6",
                      fontSize: "0.9rem",
                      fontWeight: "500",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Dirección
                  </label>
                  <input
                    type="text"
                    placeholder="Av. 6 de Agosto, La Paz"
                    value={businessData.address}
                    onChange={(e) =>
                      setBusinessData({
                        ...businessData,
                        address: e.target.value,
                      })
                    }
                    style={{
                      width: "100%",
                      padding: "1rem",
                      borderRadius: "12px",
                      border: "2px solid transparent",
                      backgroundColor: "#F6F6F6",
                      fontSize: "1rem",
                      transition: "all 0.2s ease",
                      boxSizing: "border-box",
                    }}
                    onFocus={(e) =>
                      (e.target.style.border = "2px solid #FFCB74")
                    }
                    onBlur={(e) =>
                      (e.target.style.border = "2px solid transparent")
                    }
                  />
                </div>

                <div style={{ gridColumn: "1 / -1" }}>
                  <label
                    style={{
                      display: "block",
                      color: "#F6F6F6",
                      fontSize: "0.9rem",
                      fontWeight: "500",
                      marginBottom: "0.5rem",
                    }}
                  >
                    NIT / RUC
                  </label>
                  <input
                    type="text"
                    placeholder="12345678901"
                    value={businessData.taxId}
                    onChange={(e) =>
                      setBusinessData({
                        ...businessData,
                        taxId: e.target.value,
                      })
                    }
                    style={{
                      width: "100%",
                      padding: "1rem",
                      borderRadius: "12px",
                      border: "2px solid transparent",
                      backgroundColor: "#F6F6F6",
                      fontSize: "1rem",
                      transition: "all 0.2s ease",
                      boxSizing: "border-box",
                    }}
                    onFocus={(e) =>
                      (e.target.style.border = "2px solid #FFCB74")
                    }
                    onBlur={(e) =>
                      (e.target.style.border = "2px solid transparent")
                    }
                  />
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "1rem",
                  justifyContent: "center",
                }}
              >
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  style={{
                    padding: "1rem 2rem",
                    background: "transparent",
                    color: "#F6F6F6",
                    border: "2px solid rgba(246, 246, 246, 0.3)",
                    borderRadius: "12px",
                    cursor: "pointer",
                    fontSize: "1rem",
                    fontWeight: "500",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.borderColor = "rgba(246, 246, 246, 0.6)";
                    e.target.style.backgroundColor =
                      "rgba(246, 246, 246, 0.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.borderColor = "rgba(246, 246, 246, 0.3)";
                    e.target.style.backgroundColor = "transparent";
                  }}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  style={{
                    padding: "1rem 2.5rem",
                    background:
                      "linear-gradient(135deg, #FFCB74 0%, #FFD994 100%)",
                    color: "#111111",
                    border: "none",
                    borderRadius: "12px",
                    fontWeight: "600",
                    cursor: "pointer",
                    fontSize: "1rem",
                    boxShadow: "0 8px 16px rgba(255, 203, 116, 0.3)",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "translateY(-1px)";
                    e.target.style.boxShadow =
                      "0 12px 24px rgba(255, 203, 116, 0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow =
                      "0 8px 16px rgba(255, 203, 116, 0.3)";
                  }}
                >
                  Crear Negocio & Billetera
                </button>
              </div>
            </form>
          </div>
        )}

        {createdBusiness && (
          <div
            style={{
              background: "linear-gradient(145deg, #2F2F2F 0%, #252525 100%)",
              padding: "3rem",
              borderRadius: "24px",
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                background: "linear-gradient(90deg, #10B981 0%, #34D399 100%)",
              }}
            />

            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  background:
                    "linear-gradient(135deg, #10B981 0%, #34D399 100%)",
                  borderRadius: "50%",
                  margin: "0 auto 1.5rem auto",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "2rem",
                }}
              >
                ✅
              </div>

              <h2
                style={{
                  color: "#10B981",
                  fontSize: "2.2rem",
                  fontWeight: "700",
                  marginBottom: "0.5rem",
                  letterSpacing: "-0.02em",
                }}
              >
                ¡Negocio Creado Exitosamente!
              </h2>
              <p
                style={{
                  color: "#F6F6F6",
                  opacity: 0.8,
                  fontSize: "1.1rem",
                }}
              >
                Tu billetera blockchain ha sido generada automáticamente
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gap: "2rem",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                marginBottom: "3rem",
              }}
            >
              <div
                style={{
                  background: "rgba(255, 203, 116, 0.1)",
                  padding: "2rem",
                  borderRadius: "16px",
                  border: "1px solid rgba(255, 203, 116, 0.2)",
                }}
              >
                <h3
                  style={{
                    color: "#FFCB74",
                    marginBottom: "1.5rem",
                    fontSize: "1.3rem",
                    fontWeight: "600",
                  }}
                >
                  📋 Información del Negocio
                </h3>
                <div style={{ color: "#F6F6F6", lineHeight: "1.8" }}>
                  <p style={{ margin: "0.5rem 0" }}>
                    <strong>Nombre:</strong> {createdBusiness.name}
                  </p>
                  <p style={{ margin: "0.5rem 0" }}>
                    <strong>Email:</strong> {createdBusiness.email}
                  </p>
                  <p style={{ margin: "0.5rem 0" }}>
                    <strong>Teléfono:</strong> {createdBusiness.phone}
                  </p>
                </div>
              </div>

              <div
                style={{
                  background: "rgba(16, 185, 129, 0.1)",
                  padding: "2rem",
                  borderRadius: "16px",
                  border: "1px solid rgba(16, 185, 129, 0.2)",
                }}
              >
                <h3
                  style={{
                    color: "#10B981",
                    marginBottom: "1.5rem",
                    fontSize: "1.3rem",
                    fontWeight: "600",
                  }}
                >
                  🔐 Dirección de Billetera
                </h3>
                <code
                  style={{
                    backgroundColor: "#111111",
                    padding: "1rem",
                    borderRadius: "8px",
                    display: "block",
                    wordBreak: "break-all",
                    color: "#10B981",
                    fontSize: "0.9rem",
                    fontFamily: "monospace",
                    lineHeight: "1.4",
                  }}
                >
                  {createdBusiness.wallet.address}
                </code>
              </div>
            </div>

            <div
              style={{
                background: "rgba(255, 203, 116, 0.1)",
                padding: "1.5rem",
                borderRadius: "12px",
                border: "1px solid rgba(255, 203, 116, 0.2)",
                textAlign: "center",
                marginBottom: "2rem",
              }}
            >
              <p
                style={{
                  color: "#FFCB74",
                  margin: 0,
                  fontSize: "1rem",
                  fontWeight: "500",
                }}
              >
                🔍 Guarda bien el dato de tu billetera, lo necesitarás para
                acceder a tus fondos y realizar transacciones.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Business;
