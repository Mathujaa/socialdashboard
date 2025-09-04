import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Stats from "./components/Stats";
import PostBox from "./components/PostBox";
import PostList from "./components/PostList";
import Profile from "./pages/Profile";

function App() {
  const [posts, setPosts] = useState([]);
  const [showProfile, setShowProfile] = useState(false);

  const addPost = (text) => {
    if (!text.trim()) return;
    const newPost = {
      id: Date.now(),
      text,
      likes: 0,
      time: new Date().toLocaleString(),
    };
    setPosts([newPost, ...posts]);
  };

  const likePost = (id) => {
    setPosts(
      posts.map((post) =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  return (
    <div>
      <Navbar onProfileClick={() => setShowProfile(!showProfile)} />

      <div className="dashboard">
        {showProfile ? (
          <Profile />
        ) : (
          <>
            <Stats totalPosts={posts.length} activeUsers={3} />
            <PostBox onPost={addPost} />
            <PostList posts={posts} onLike={likePost} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
