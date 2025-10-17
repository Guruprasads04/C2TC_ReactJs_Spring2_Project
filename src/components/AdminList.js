import React from "react";
import "./AdminList.css";

const AdminList = ({ admins, fetchAdmins, setEditingAdmin }) => {
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this admin?")) {
      try {
        const response = await fetch(`http://localhost:8080/Admin/${id}`, {
          method: "DELETE",
        });

        if (response.ok) {
          await fetchAdmins();
        }
      } catch (error) {
        console.error("Error deleting admin:", error);
      }
    }
  };

  return (
    <div className="list-container">
      <h2>Admin List</h2>
      {admins.length === 0 ? (
        <p>No admins found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {admins.map((admin) => (
              <tr key={admin.id}>
                <td>{admin.id}</td>
                <td>{admin.username}</td>
                <td>{admin.email}</td>
                <td>
                  <button onClick={() => setEditingAdmin(admin)}>Edit</button>
                  <button onClick={() => handleDelete(admin.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminList;
