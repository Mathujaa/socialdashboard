import React, { useEffect, useState } from "react";
import Composer from "../components/Composer";
import PostCard from "../components/PostCard";
import api from "../services/api";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch posts from API (or fallback to empty array)
  async function fetchPosts() {
    setLoading(true);
    try {
      const res = await api.get("/posts");
      // json-server returns array; reverse to show newest first
      setPosts(res.data.slice().reverse());
    } catch (err) {
      console.warn("API not available, using local fallback", err.message);
      setPosts([]); // or local fallback
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  async function handlePost(postData) {
    // Try to persist to API; if fails, update local state so UI still works
    try {
      await api.post("/posts", postData);
      fetchPosts();
    } catch (err) {
      // fallback: assign id locally
      const id = Date.now();
      setPosts(prev => [{ id, ...postData }, ...prev]);
    }
  }

  async function handleLike(id) {
    try {
      // If you are using json-server, increment likes by fetching the post then patch
      const p = posts.find(x => x.id === id);
      if (!p) return;
      await api.patch(`/posts/${id}`, { likes: (p.likes || 0) + 1 });
      fetchPosts();
    } catch (err) {
      // fallback local increment
      setPosts(prev => prev.map(x => x.id === id ? { ...x, likes: (x.likes||0)+1 } : x));
    }
  }

  return (
    <div>
      <Composer onPost={handlePost} />
      {loading && <div style={{marginBottom:12}}>Loading...</div>}
      {posts.length === 0 && !loading && <div className="card">No posts yet — be the first!</div>}
      {posts.map(p => <PostCard key={p.id} post={p} onLike={handleLike} />)}
    </div>
  );
}
