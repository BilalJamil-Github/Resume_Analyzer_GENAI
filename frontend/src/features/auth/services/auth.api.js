import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

export async function register({ username, email, password }) {
  try {
    console.log(
      "Email and password and username in login = ",
      email,
      " ",
      password,
      " ",
      username,
    );

    const response = await api.post("/api/auth/register", {
      username,
      email,
      password,
    });

    return response.data;
  } catch (err) {
    console.log(err);
  }
}

export async function login({ email, password }) {
  try {
    console.log("Email and password in login = ", email, " ", password);
    const response = await api.post("/api/auth/login", { email, password });

    return response.data;
  } catch (err) {
    console.log(err);
  }
}

export async function logout() {
  try {
    const response = await api.get("/api/auth/logout");
    console.log("logout", response.data);
    return response.data;
  } catch (err) {
    console.log(err);
  }
}

export async function getMe() {
  try {
    const response = await api.get("/api/auth/get-me");
    console.log("GET_ME response = ", response);
    return response.data;
  } catch (err) {
    console.log(err);
  }
}
