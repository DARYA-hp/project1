import { createContext, useReducer, useEffect } from "react";
import axios from "axios";

const UserContext = createContext();

const initialState = {
  users: [],
  loading: false,
  editingUser: null,
}

function userReducer(state, action) {
  switch (action.type) {
    case "SET_USERS":
      return { ...state, users: action.payload, loading: false };
    case "ADD_USER":
      return { ...state, users: [...state.users, action.payload] };
    case "DELETE_USER":
      return {
        ...state,
        users: state.users.filter((u) => u.id !== action.payload),
      };
    case "SET_EDIT_USER":
      return { ...state, editingUser: action.payload };
    case "UPDATE_USER":
      return {
        ...state,
        users: state.users.map((u) =>
          u.id === action.payload.id ? action.payload : u
        ),
        editingUser: null,
      }

    case "LOADING":
      return { ...state, loading: true };
    default:
      return state;
  }
}

export function UserProvider({ children }) {
  const [state, dispatch] = useReducer(userReducer, initialState);

  useEffect(() => {
    dispatch({ type: "LOADING" });
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        dispatch({ type: "SET_USERS", payload: res.data });
      })
  }, [])

  return (
    <UserContext.Provider value={{ state, dispatch }}>
      {children}
    </UserContext.Provider>
  )
}

export default UserContext;
