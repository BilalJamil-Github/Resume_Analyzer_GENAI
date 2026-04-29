import { createContext, useEffect } from "react";
import { useState } from "react";
import { getMe } from "./services/auth.api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setuser] = useState(null);
  const [loading, setloading] = useState(true);

  useEffect(() => {
    const getAndSetUser = async () => {
      console.log("Auth check started");

      try {
        const data = await getMe();
        console.log("API response:", data);

        setuser(data?.user || null);
      } catch (err) {
        console.log("ERROR:", err);
      } finally {
        console.log("Stopping loading");
        setloading(false);
      }
    };

    getAndSetUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setuser, loading, setloading }}>
      {children}
    </AuthContext.Provider>
  );
};
