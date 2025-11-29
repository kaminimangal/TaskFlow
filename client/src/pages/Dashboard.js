import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const [boards, setBoards] = useState([]);
  const [newBoardTitle, setNewBoardTitle] = useState("");

  // 1. Function to Get Boards from Server
  const fetchBoards = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("/api/boards", {
        method: "GET",
        headers: {
          "x-auth-token": token, // <--- SHOWING THE BADGE
        },
      });

      if (response.status === 401) {
        // Token invalid/expired? Kick them out
        handleLogout();
      }

      const data = await response.json();
      setBoards(data); // Put the data in the bucket
    } catch (err) {
      console.error("Error fetching boards:", err);
    }
  };

  // 2. Run this when page loads
  useEffect(() => {
    fetchBoards();
  }, []);

  // 3. Function to Create a New Board
  const handleCreateBoard = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("/api/boards", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-auth-token": token, // <--- SHOWING THE BADGE
        },
        body: JSON.stringify({ title: newBoardTitle }),
      });

      if (response.ok) {
        setNewBoardTitle(""); // Clear input
        fetchBoards(); // Refresh the list immediately
      }
    } catch (err) {
      console.error("Error creating board:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{ padding: "50px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>🚀 My Projects</h1>
        <button
          onClick={handleLogout}
          style={{
            background: "#e74c3c",
            color: "white",
            border: "none",
            padding: "8px 15px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Log Out
        </button>
      </div>

      {/* CREATE BOARD SECTION */}
      <div
        style={{
          marginTop: "30px",
          background: "#f0f2f5",
          padding: "20px",
          borderRadius: "8px",
        }}
      >
        <h3>Create New Board</h3>
        <form
          onSubmit={handleCreateBoard}
          style={{ display: "flex", gap: "10px" }}
        >
          <input
            type="text"
            placeholder="Board Title (e.g. Website Redesign)"
            value={newBoardTitle}
            onChange={(e) => setNewBoardTitle(e.target.value)}
            style={{
              padding: "10px",
              flex: 1,
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
            required
          />
          <button
            type="submit"
            style={{
              padding: "10px 20px",
              background: "#2ecc71",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Create
          </button>
        </form>
      </div>

      {/* LIST BOARDS SECTION */}
      <div
        style={{
          marginTop: "40px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        {boards.map((board) => (
          <div
            key={board._id}
            onClick={() => navigate(`/board/${board._id}`)}
            style={{
              padding: "20px",
              background: "white",
              border: "1px solid #ddd",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              cursor: "pointer",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.02)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <h3 style={{ margin: "0 0 10px 0", color: "#34495e" }}>
              {board.title}
            </h3>
            <p style={{ color: "#7f8c8d", fontSize: "0.8rem" }}>
              Created: {new Date(board.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>

      {boards.length === 0 && (
        <p style={{ textAlign: "center", marginTop: "20px", color: "#777" }}>
          No boards yet. Create one!
        </p>
      )}
    </div>
  );
};

export default Dashboard;
