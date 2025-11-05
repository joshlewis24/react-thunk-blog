export const fetchPosts = () => async (dispatch) => {
  dispatch({ type: "FETCH_POSTS_REQUEST" });
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
    const data = await res.json();
    dispatch({ type: "FETCH_POSTS_SUCCESS", payload: data });
  } catch (err) {
    dispatch({ type: "FETCH_POSTS_FAILURE", payload: err.message });
  }
};

export const addPost = (post) => ({ type: "ADD_POST", payload: post });
export const editPost = (post) => ({ type: "EDIT_POST", payload: post });
export const deletePost = (id) => ({ type: "DELETE_POST", payload: id });
