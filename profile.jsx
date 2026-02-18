import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const storedUser = JSON.parse(localStorage.getItem("user"));

  const [profile, setProfile] = useState({
    name: storedUser?.name || "",
    email: storedUser?.email || "",
    course: storedUser?.course || "",
    skills: storedUser?.skills || "",
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify(profile));
    alert("Profile updated!");
    navigate("/dashboard");
  };

  return (
    <div className="container">
      <h2>Edit Profile</h2>
      <form onSubmit={handleSave}>
        <input type="text" name="name" value={profile.name} onChange={handleChange} />
        <input type="email" name="email" value={profile.email} onChange={handleChange} />
        <input type="text" name="course" placeholder="Course" value={profile.course} onChange={handleChange} />
        <input type="text" name="skills" placeholder="Skills" value={profile.skills} onChange={handleChange} />
        <button type="submit">Save / Update</button>
      </form>
    </div>
  );
}

export default Profile;