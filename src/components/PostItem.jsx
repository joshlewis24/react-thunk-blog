import React from "react";

export default function PostItem({ post, onDelete, onEdit }) {
  return (
    <div className="post-item">
      <h3>{post.title}</h3>
      <p>{post.body}</p>
      <button onClick={onEdit}>Edit</button>
      <button onClick={() => onDelete(post.id)}>Delete</button>
    </div>
  );
}
