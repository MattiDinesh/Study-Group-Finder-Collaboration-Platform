import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Welcome, {user?.name}</h2>

      <div className="card">
        <h3>Profile Summary</h3>
        <p>Email: {user?.email}</p>
      </div>

      <button onClick={() => navigate("/profile")}>Edit Profile</button>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;