import React from "react";

function PostItem({ post, onLike }) {
  return (
    <div className="post-card">
      <h4>You</h4>
      <small>{post.time}</small>
      <p>{post.text}</p>
      <button onClick={() => onLike(post.id)}>❤️ {post.likes}</button>
    </div>
  );
}

export default PostItem;
