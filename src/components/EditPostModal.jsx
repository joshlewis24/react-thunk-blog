import React, { useState } from "react";

export default function EditPostModal({ post, onSave, onClose }) {
  const [title, setTitle] = useState(post.title);
  const [body, setBody] = useState(post.body);

  const handleSave = () => {
    onSave({ ...post, title, body });
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Edit Post</h3>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea value={body} onChange={(e) => setBody(e.target.value)} />
        <button onClick={handleSave}>Save</button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}
