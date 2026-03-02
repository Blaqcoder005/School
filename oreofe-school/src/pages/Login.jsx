import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/global.css";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();


  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/login",
        null,
        {
          params: {
            email,
            password,
          },
        }
      );

      const token = response.data.access_token;

      localStorage.setItem("token", token);
      navigate("/admin");

    } catch (error) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="container login-page">
      <h2>Admin Login</h2>

      <form onSubmit={handleLogin} className="login-form">
        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="admin-btn">Login</button>
      </form>
    </div>
  );
}

export default Login;
