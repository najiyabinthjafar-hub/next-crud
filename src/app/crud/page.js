"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/users");

      if (!res.ok) throw new Error("Failed to fetch users");

      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.log("Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Delete user
  const handleDelete = async (id) => {
    const confirmDelete = confirm("Delete this user?");
    if (!confirmDelete) return;

    try {
      const res = await fetch("/api/users", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (!res.ok) throw new Error("Delete failed");

      fetchUsers();
    } catch (err) {
      console.log("Delete Error:", err);
    }
  };

  return (
    <div className="page">

      {/* Header */}
      <div className="header">
        <h1 className="title">Users</h1>

        <Link href="/crud/add" className="addBtn">
          + Add User
        </Link>
      </div>

      {/* Content */}
      <div className="container">
        {loading ? (
          <p className="msg">Loading...</p>
        ) : users.length === 0 ? (
          <p className="empty">No users found</p>
        ) : (
          <div className="userList">
            {users.map((user) => (
              <div key={user._id} className="userCard">

                {/* User Info */}
                <div>
                  <h2 className="userName">{user.name}</h2>
                  <p className="userEmail">{user.email}</p>
                  {user.phone && (
                    <p className="userPhone">{user.phone}</p>
                  )}
                </div>

                {/* Actions */}
                <div className="actions">
                  <Link
                    href={`/crud/edit/${user._id}`}
                    className="editBtn"
                  >
                    ✏️ Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(user._id)}
                    className="deleteBtn"
                  >
                    🗑 Delete
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}