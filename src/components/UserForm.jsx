import { useState, useContext, useEffect } from "react";
import UserContext from "../context/UserContext";
import axios from "axios";

function UserForm() {
  const { state, dispatch } = useContext(UserContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (state.editingUser) {
      setName(state.editingUser.name);
      setEmail(state.editingUser.email);
    }
  }, [state.editingUser]);

  function handleSubmit(e) {
    e.preventDefault();

    if (state.editingUser) {
      axios.put(`https://jsonplaceholder.typicode.com/users/${state.editingUser.id}`, {
        id: state.editingUser.id,
        name,
        email,
      }).then((res) => {
        dispatch({ type: "UPDATE_USER", payload: res.data });
      })
      
    } else {

      const newUser = { id: Date.now(), name, email };
      dispatch({ type: "ADD_USER", payload: newUser });
    }

    setName("");
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name" value={name} onChange={(e) => setName(e.target.value)}
        style={{ border:"1px solid blue"}}
      />
      <input
        placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
        style={{ border:"1px solid blue" , marginLeft:"20px"}}
      />
      <button type="submit" style={{backgroundColor:"lightblue", marginLeft:"20px"}}>
        {state.editingUser ? "Update User" : "Add User"}
      </button>
    </form>
  );
}

export default UserForm;
