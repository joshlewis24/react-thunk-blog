export const login = (username, password) => (dispatch, getState) => {
  dispatch({ type: "LOGIN_REQUEST" });

  const { users } = getState().users;
  const user = users.find((u) => u.username === username && u.password === password);

  if (user) {
    dispatch({ type: "LOGIN_SUCCESS", payload: user });
  } else {
    dispatch({ type: "LOGIN_FAILURE" });
  }
};

export const logout = () => ({ type: "LOGOUT" });
