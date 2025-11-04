// src/App.js
import React, { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [token, setToken] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    // Enviamos como x-www-form-urlencoded, que Spring @RequestParam acepta bien
    const body = new URLSearchParams();
    body.append("username", username);
    body.append("password", password);

    try {
      const resp = await fetch("http://localhost:8080/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString(),
        // importante para permitir que el navegador acepte la cookie que el servidor devuelve
        credentials: "include",
      });

      const data = await resp.json();

      if (data.token) {
        setToken(data.token);
        setMessage("Inicio de sesión correcto");
      } else if (data.error) {
        setMessage("Error: " + data.error);
        setToken("");
      } else {
        setMessage("Respuesta inesperada");
        setToken(JSON.stringify(data));
      }
    } catch (err) {
      setMessage("Error en la solicitud: " + err.message);
      setToken("");
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: "40px auto", fontFamily: "Arial, sans-serif" }}>
      <h2>Login (lab vulnerable)</h2>
      <form onSubmit={handleLogin} style={{ display: "grid", gap: 8 }}>
        <label>
          Usuario
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="admin"
            required
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
        </label>

        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="admin123"
            required
            style={{ width: "100%", padding: 8, marginTop: 4 }}
          />
        </label>

        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit" style={{ padding: "8px 12px" }}>Entrar</button>
          <button type="button" onClick={() => { setUsername(""); setPassword(""); setMessage(""); setToken(""); }} style={{ padding: "8px 12px" }}>
            Limpiar
          </button>
        </div>
      </form>

      {message && (
        <div style={{ marginTop: 20, padding: 12, border: "1px solid #ddd", borderRadius: 6 }}>
          <strong>{message}</strong>
          {token && (
            <>
              <div style={{ marginTop: 8, fontSize: 13 }}>Token devuelto por el backend:</div>
              <textarea readOnly value={token} rows={4} style={{ width: "100%", marginTop: 6 }} />
              <div style={{ marginTop: 6, fontSize: 12, color: "#555" }}>
                iniciado.
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
