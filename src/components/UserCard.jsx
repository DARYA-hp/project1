import { useContext } from "react";
import UserContext from "../context/UserContext";

function UserCard({ user }) {
  const { dispatch } = useContext(UserContext);

  function handleDelete() {
    dispatch({ type: "DELETE_USER", payload: user.id });
  }

  function handleEdit() {
    dispatch({ type: "SET_EDIT_USER", payload: user });
  }

  return (
    <div style={{ border: "1px solid blue", margin: "10px", padding: "10px" }}>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <button onClick={handleDelete}>Delete</button>
      <button onClick={handleEdit} style={{ marginLeft: "10px" }}>Edit</button>
    </div>
  );
}

export default UserCard;
