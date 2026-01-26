import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { login, logout, isLoggedIn, userName, role } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [userRole, setUserRole] = useState("user");

  return (
    <>
      <h3>Authentication</h3>

      {!isLoggedIn ? (
        <>
          <input
            placeholder="Username"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <select onChange={e => setUserRole(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          <button onClick={() => login(name, userRole)}>Login</button>
        </>
      ) : (
        <>
          <p>
            Welcome <b>{userName}</b> ({role.toUpperCase()})
          </p>
          <button className="danger" onClick={logout}>Logout</button>
        </>
      )}
    </>
  );
};

export default Login;
