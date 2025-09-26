"use client";

import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button
      onClick={() => setLiked(!liked)}
      style={{
        padding: "8px 16px",
        borderRadius: "6px",
        border: "none",
        cursor: "pointer",
        backgroundColor: liked ? "red" : "#eee",
        color: liked ? "white" : "black",
        fontWeight: "bold",
        transition: "all 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = liked ? "#cc0000" : "#ddd";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = liked ? "red" : "#eee";
      }}
    >
      {liked ? "? Liked" : "? Like"}
    </button>
  );
}
