import React, { useState } from "react";

export default function Composer({ onPost }) {
  const [text, setText] = useState("");

  async function submit() {
    if (!text.trim()) return;
    await onPost({ content: text.trim(), author: "You", likes: 0, time: new Date().toISOString() });
    setText("");
  }

  return (
    <div className="composer card">
      <textarea placeholder="What's happening?" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="row">
        <button className="btn" onClick={submit}>Post</button>
      </div>
    </div>
  );
}
