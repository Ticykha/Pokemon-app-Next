"use client";

import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button
      onClick={() => setLiked(!liked)}
      className="absolute top-3 right-3 text-xl"
    >
      {liked ? "❤️" : "🤍"}
    </button>
  );
}