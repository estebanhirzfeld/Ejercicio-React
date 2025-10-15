import { useState } from "react";


function PostCard({ title, initialLikes }) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    if (liked) return; 
    setLikes(likes + 1);
    setLiked(true);
  };

  const handleDislike = () => {
    if (!liked) return;
    setLikes(likes - 1);
    setLiked(false);
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
      <h2>{title}</h2>
      <p>Likes: {likes}</p>
      <button onClick={handleLike} style={{ display: "inline-block" }}>
        👍 Like
      </button>
      <button onClick={handleDislike} style={{ display: "inline-block" }}>
        👎 Dislike
      </button>
    </div>
  );
}

export default PostCard;