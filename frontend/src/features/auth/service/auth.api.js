import axios from "axios";

const authApiInstance = axios.create({
  baseURL: "http://localhost:3000/api/auth",
  withCredentials: true,
});

export const registerUser = async (credential) => {
  const response = await authApiInstance.post("/register", credential);
  return response.data;
};

export const loginUser = async (credential) => {
  const response = await authApiInstance.post("/login", credential);
  return response.data;
};
