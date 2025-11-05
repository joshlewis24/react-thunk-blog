import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, addPost, deletePost, editPost } from "../redux/actions/postsActions";
import { logout } from "../redux/actions/authActions";
import PostItem from "./PostItem";
import AddPostForm from "./AddPostForm";
import EditPostModal from "./EditPostModal";
import { useNavigate } from "react-router-dom";

export default function Posts() {
  const { posts, loading, error } = useSelector((state) => state.posts);
  const { currentUser } = useSelector((state) => state.auth);
  const [editingPost, setEditingPost] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const handleAdd = (title, body) => {
    const newPost = { id: Date.now(), title, body };
    dispatch(addPost(newPost));
  };

  const handleDelete = (id) => {
    dispatch(deletePost(id));
  };

  const handleEdit = (post) => {
    dispatch(editPost(post));
    setEditingPost(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="posts-container">
      <h2>Welcome, {currentUser?.username}</h2>
      <button onClick={handleLogout}>Logout</button>
      <AddPostForm onAdd={handleAdd} />
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {posts.map((post) => (
        <PostItem
          key={post.id}
          post={post}
          onDelete={handleDelete}
          onEdit={() => setEditingPost(post)}
        />
      ))}
      {editingPost && (
        <EditPostModal post={editingPost} onSave={handleEdit} onClose={() => setEditingPost(null)} />
      )}
    </div>
  );
}
