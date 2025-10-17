import React, { useState, useEffect } from "react";
import "./AdminForm.css";

const AdminForm = ({ fetchAdmins, editingAdmin, setEditingAdmin }) => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: "",
  });

  // Fill form when editing an admin
  useEffect(() => {
    if (editingAdmin) {
      setFormData(editingAdmin);
    }
  }, [editingAdmin]);

  // Handle form input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = editingAdmin ? "PUT" : "POST";
    const url = editingAdmin
      ? `http://localhost:8080/Admin/${editingAdmin.id}`
      : "http://localhost:8080/Admin/save";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        await fetchAdmins();
        setFormData({ username: "", password: "", email: "" });
        setEditingAdmin(null);
      }
    } catch (error) {
      console.error("Error saving admin:", error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingAdmin ? "Edit Admin" : "Add New Admin"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <button type="submit">
          {editingAdmin ? "Update Admin" : "Add Admin"}
        </button>
      </form>
    </div>
  );
};

export default AdminForm;
