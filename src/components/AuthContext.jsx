import { createContext, useState, useEffect, useContext } from "react";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  // Changed from sessionStorage to localStorage for persistence
  const [currentUser, setCurrentUser] = useState(() => {
    const token = localStorage.getItem("token");
    return token || null;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("token", currentUser);
    } else {
      localStorage.removeItem("token");
    }
  }, [currentUser]);

  return (
    <AuthContext.Provider value={{ currentUser, setCurrentUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
