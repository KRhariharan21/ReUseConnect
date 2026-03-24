import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("user", JSON.stringify(res.data));

      alert("Login Successful");

      navigate("/dashboard");

    } catch (error) {
      alert("Login Failed");
    }
  };

  return (
    <div style={{ padding: "30px" }}>

      <h2>Login to ReUseConnect</h2>

      <form onSubmit={handleSubmit}>

        <div>
          <label>Email</label><br/>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <br/>

        <div>
          <label>Password</label><br/>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <br/>

        <button type="submit">Login</button>

      </form>

    </div>
  );
}

export default Login;
