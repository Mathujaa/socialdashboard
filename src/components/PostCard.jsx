import React from "react";

export default function PostCard({ post, onLike }) {
  return (
    <article className="card">
      <div className="post-meta">
        <div>
          <div className="author">{post.author}</div>
          <div style={{fontSize:12,color:"#64748b"}}>{new Date(post.time).toLocaleString()}</div>
        </div>
        <div style={{textAlign:"right"}}>{post.likes ?? 0} ❤️</div>
      </div>
      <div className="post-body">{post.content}</div>
      <div className="actions">
        <button className="like" onClick={() => onLike(post.id)}>Like</button>
      </div>
    </article>
  );
}
