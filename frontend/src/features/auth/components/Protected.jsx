import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router-dom";

const Protected = ({ children }) => {
  const { loading, user } = useAuth();

  if (loading) {
    return (
      <main>
        {" "}
        <h1>Loading ... </h1>{" "}
      </main>
    );
  }
  console.log("User :", user);
  if (!user) {
    console.log("User :", user);
    return <Navigate to={"/login"} />;
  }

  return children;
};

export default Protected;
