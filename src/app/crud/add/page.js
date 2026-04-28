"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, phone }),
    });

    router.push("/crud");
  };

  return (
    <div className="page">
      <div className="formCard">

        <h1>Add User</h1>

        <form onSubmit={handleSubmit}>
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

          <button type="submit">Add User</button>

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