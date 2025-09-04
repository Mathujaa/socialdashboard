import React, { useState } from "react";

function PostBox({ onPost }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onPost(text);
    setText("");
  };

  return (
    <form className="post-box" onSubmit={handleSubmit}>
      <textarea
        placeholder="What's happening?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Post</button>
    </form>
  );
}

export default PostBox;
