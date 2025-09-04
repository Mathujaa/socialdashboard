import React from "react";
import PostItem from "./PostItem";

function PostList({ posts, onLike }) {
  return (
    <div>
      {posts.map((post) => (
        <PostItem key={post.id} post={post} onLike={onLike} />
      ))}
    </div>
  );
}

export default PostList;
