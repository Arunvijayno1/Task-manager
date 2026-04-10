const BASE_URL = process.env.REACT_APP_API_URL || "/tasks";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  const json = await res.json();

  if (!res.ok) {
    throw new Error(json.error || "An error occurred.");
  }

  return json;
}

export const getTasks = () => request("");

export const createTask = (title) =>
  request("", {
    method: "POST",
    body: JSON.stringify({ title }),
  });

export const updateTask = (id, fields) =>
  request(`/${id}`, {
    method: "PATCH",
    body: JSON.stringify(fields),
  });

export const deleteTask = (id) =>
  request(`/${id}`, { method: "DELETE" });
