import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const Board = () => {
  const { id } = useParams(); // Get ID from URL
  const navigate = useNavigate();
  const [board, setBoard] = useState(null);
  const [newListTitle, setNewListTitle] = useState("");

  // We use a separate state to track "Which list is adding a card right now?"
  const [cardInput, setCardInput] = useState({ listId: null, text: "" });

  const fetchBoard = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`/api/boards/${id}`, {
        headers: { "x-auth-token": token },
      });

      if (response.status === 401) {
        alert("Unauthorized!");
        navigate("/");
        return;
      }

      const data = await response.json();
      setBoard(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBoard();
  }, [id, navigate]);

  // --- 2. ADD List Logic ----
  const handleAddList = async (e) => {
    e.preventDefault();
    if (!newListTitle) return;
    const token = localStorage.getItem("token");
    await fetch(`/api/boards/${id}/lists`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-auth-token": token },
      body: JSON.stringify({ title: newListTitle }),
    });
    setNewListTitle("");
    fetchBoard();
  };

  // --- 3. ADD CARD LOGIC ---
  const handleAddCard = async (listId) => {
    if (!cardInput.text) return;
    const token = localStorage.getItem("token");
    await fetch(`/api/boards/${id}/lists/${listId}/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-auth-token": token },
      body: JSON.stringify({ title: cardInput.text }),
    });
    setCardInput({ listId: null, text: "" }); // Reset input
    fetchBoard(); // Refresh data
  };

  if (!board)
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Loading Board...
      </h2>
    );

  return (
    <div
      style={{
        padding: "20px",
        height: "100vh",
        backgroundColor: "#0079bf",
        overflowX: "auto",
      }}
    >
      {/* Trello Blue */}
      <h1 style={{ color: "white", marginBottom: "20px" }}>{board.title}</h1>
      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "flex-start",
        }}
      >
        {/*  --- RENDER EXISTING LISTS --- */}
        {board.lists.map((list) => (
          <div
            key={list._id}
            style={{
              background: "#ebecf0",
              minWidth: "270px",
              padding: "10px",
              borderRadius: "5px",
            }}
          >
            <h4 style={{ margin: "0 0 10px 0", color: "#172b4d" }}>
              {list.title}
            </h4>
            {/* Render Cards in this List */}
            <div style={{ maxHeight: "400px", overflowY: "auto" }}>
              {list.cards.map((card) => (
                <div
                  key={card._id}
                  style={{
                    background: "white",
                    padding: "8px",
                    marginBottom: "8px",
                    borderRadius: "3px",
                    boxShadow: "0 1px 0 rgba(9,30,66,.25)",
                  }}
                >
                  {card.title}
                </div>
              ))}
            </div>
            {/* Input to Add Card */}
            {cardInput.listId === list._id ? (
              <div>
                <input
                  autoFocus
                  type="text"
                  placeholder="Enter card title..."
                  value={cardInput.text}
                  onChange={(e) =>
                    setCardInput({ ...cardInput, text: e.target.value })
                  }
                  style={{ width: "93%", padding: "5px", marginBottom: "5px" }}
                />
                <button
                  onClick={() => handleAddCard(list._id)}
                  style={{
                    background: "#0079bf",
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    cursor: "pointer",
                  }}
                >
                  Add
                </button>
                <button
                  onClick={() => setCardInput({ listId: null, text: "" })}
                  style={{
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    marginLeft: "5px",
                  }}
                >
                  X
                </button>
              </div>
            ) : (
              <button
                onClick={() => setCardInput({ listId: list._id, text: "" })}
                style={{
                  width: "100%",
                  textAlign: "left",
                  background: "transparent",
                  border: "none",
                  color: "#5e6c84",
                  cursor: "pointer",
                  padding: "5px",
                }}
              >
                + Add a card
              </button>
            )}
          </div>
        ))}

        {/* --- CREATE NEW LIST FORM --- */}
        <div
          style={{
            minWidth: "270px",
            background: "rgba(255,255,255,0.2)",
            padding: "10px",
            borderRadius: "5px",
          }}
        >
          <form onSubmit={handleAddList}>
            <input
              type="text"
              placeholder="+ Add another list"
              value={newListTitle}
              onChange={(e) => setNewListTitle(e.target.value)}
              style={{
                width: "100%",
                padding: "8px",
                border: "none",
                borderRadius: "3px",
                boxSizing: "border-box",
              }}
            />
            {newListTitle && (
              <button
                type="submit"
                style={{
                  marginTop: "5px",
                  background: "#2ecc71",
                  border: "none",
                  padding: "5px 10px",
                  color: "white",
                  borderRadius: "3px",
                  cursor: "pointer",
                }}
              >
                Add List
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Board;
