import { useContext } from "react";
import UserContext from "../context/UserContext";
import UserCard from "../components/UserCard";
import UserForm from "../components/UserForm";

function UsersPage() {
  const { state } = useContext(UserContext);

  if (state.loading) return <p>Loading...</p>;

  return (
    <div>
      <h2 style={{color:"darkblue"}}>Users List</h2>
      <UserForm />
      {state.users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

export default UsersPage;
