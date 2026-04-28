"use client";

import { useEffect, useState } from "react";
import Card from "../../../../components/Card";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1 style={{ marginBottom: "20px" }}>Users List</h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
          justifyContent: "center",
        }}
      >
        {users.map((user) => (
          <div
            key={user.id}
            style={{
              background: "#fff",
              padding: "15px",
              borderRadius: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              width: "200px",
            
            }}
          >
            <h3 style={{ marginBottom: "5px" }}>{user.name}</h3>
            <p style={{ color: "gray", fontSize: "14px" }}>
              {user.email}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}