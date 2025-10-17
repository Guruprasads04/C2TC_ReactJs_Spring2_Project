import React, { useState, useEffect } from "react";
import "./App.css";
import AdminForm from "./components/AdminForm";
import AdminList from "./components/AdminList";

const App = () => {
  const [admins, setAdmins] = useState([]);
  const [editingAdmin, setEditingAdmin] = useState(null);

  useEffect(() => {
    fetchAdmins();
  }, []);

  // Fetch all admins from backend
  const fetchAdmins = async () => {
    try {
      const response = await fetch("http://localhost:8080/Admin/list");
      const data = await response.json();
      console.log("Fetched Admins:", data);
      setAdmins(data);
    } catch (error) {
      console.error("Error fetching admins:", error);
    }
  };

  return (
    <div className="App">
      <h1>Admin Management System</h1>
      <AdminForm
        fetchAdmins={fetchAdmins}
        editingAdmin={editingAdmin}
        setEditingAdmin={setEditingAdmin}
      />
      <AdminList
        admins={admins}
        fetchAdmins={fetchAdmins}
        setEditingAdmin={setEditingAdmin}
      />
    </div>
  );
};

export default App;
