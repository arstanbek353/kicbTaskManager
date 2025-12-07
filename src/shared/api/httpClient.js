const BASE_URL = "http://localhost:3001";

export const http = {
  async get(url) {
    const res = await fetch(BASE_URL + url);
    return res.json();
  },

  async post(url, data) {
    const res = await fetch(BASE_URL + url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async patch(url, data) {
    const res = await fetch(BASE_URL + url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async delete(url) {
    await fetch(BASE_URL + url, { method: "DELETE" });
  }
};
