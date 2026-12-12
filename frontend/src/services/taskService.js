
const API = "http://localhost:5000/api";

const getToken = () => localStorage.getItem("taskmateToken");

const request = async (url, options = {}) => {
  const response = await fetch(`${API}${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
      ...options.headers
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
};

export const registerUser = ({ name, email, password }) =>
  request("/auth/register", {
    method: "POST",
    body: JSON.stringify({
      name,
      email,
      password
    })
  });

export const loginUser = ({ email, password }) =>
  request("/auth/login", {
    method: "POST",
    body: JSON.stringify({
      email,
      password
    })
  });

export const getTasks = () => request("/tasks");

export const addTask = (task) =>
  request("/tasks", {
    method: "POST",
    body: JSON.stringify(task)
  });

export const updateTask = (id) =>
  request(`/tasks/${id}`, {
    method: "PATCH"
  });

export const deleteTask = (id) =>
  request(`/tasks/${id}`, {
    method: "DELETE"
  });
