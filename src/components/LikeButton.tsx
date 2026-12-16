"use client";

import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button
      onClick={() => setLiked(!liked)}
      className="like-button"
      aria-label={liked ? "Remove from favorites" : "Add to favorites"}
      aria-pressed={liked}
      type="button"
    >
      {liked ? "❤️" : "🤍"}
    </button>
  );
}