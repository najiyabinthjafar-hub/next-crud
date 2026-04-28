"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function EditUser() {
  const { id } = useParams();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Fetch single user
  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        const user = data.find((u) => u._id === id);
        if (user) {
          setName(user.name);
          setEmail(user.email);
        }
      });
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    await fetch("/api/users", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, name, email }),
    });

    router.push("/crud");
  };

  return (
    <div className="page">
      <div className="formCard">

        <h1>Edit User</h1>

        <form onSubmit={handleUpdate}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
          />

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />

          <button type="submit">Update User</button>

          <button
            type="button"
            className="backBtn"
            onClick={() => router.push("/crud")}
          >
            ← Back
          </button>
        </form>

      </div>
    </div>
  );
}