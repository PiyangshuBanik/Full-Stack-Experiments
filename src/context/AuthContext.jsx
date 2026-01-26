import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("auth"));
    if (saved) {
      setIsLoggedIn(true);
      setUserName(saved.userName);
      setRole(saved.role);
    }
  }, []);

  const login = (name, userRole) => {
    setIsLoggedIn(true);
    setUserName(name);
    setRole(userRole);
    localStorage.setItem(
      "auth",
      JSON.stringify({ userName: name, role: userRole })
    );
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserName("");
    setRole("");
    localStorage.removeItem("auth");
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, userName, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
