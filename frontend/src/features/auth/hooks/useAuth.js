import { useContext, useEffect } from "react";
import { logout, login, register, getMe } from "../services/auth.api";
import { AuthContext } from "../auth.context";
import Cookies from "js-cookie";

export const useAuth = () => {
  const context = useContext(AuthContext);
  const { user, setuser, loading, setloading } = context;

  const handleLogin = async ({ email, password }) => {
    console.log("Inside handleLogin ", email, " ", password);

    setloading(true);
    try {
      const data = await login({ email, password });
      setuser(data.user);
    } catch (error) {
    } finally {
      setloading(false);
    }
  };

  const handleRegister = async ({ username, email, password }) => {
    setloading(true);
    try {
      const data = await register({ username, email, password });
      setuser(data.user);
    } catch (error) {
    } finally {
      setloading(false);
    }
  };

  const handleLogout = async () => {
    setloading(true);

    try {
      const data = await logout();
      cookie.clear();
      setuser(null);
    } catch (error) {
    } finally {
      Cookies.remove("token");
      setloading(false);
    }
  };

  const fetch = async () => {
    try {
      const data = await getMe();
      setuser(data.user);
    } catch (err) {
      console.log(err);
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  return { user, loading, handleLogin, handleLogout, handleRegister };
};
