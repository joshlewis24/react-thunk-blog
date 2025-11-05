const initialState = {
  isAuth: false,
  currentUser: null,
  error: null,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case "LOGIN_REQUEST":
      return { ...state, error: null };
    case "LOGIN_SUCCESS":
      return { ...state, isAuth: true, currentUser: action.payload, error: null };
    case "LOGIN_FAILURE":
      return { ...state, error: "Invalid credentials", isAuth: false, currentUser: null };
    case "LOGOUT":
      return initialState;
    default:
      return state;
  }
};

export default authReducer;
