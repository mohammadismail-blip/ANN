// Empty base = same origin (Vite proxies /api in dev; FastAPI serves everything in production).
const API = import.meta.env.VITE_API_URL ?? "";

async function parse(res) {
  if (!res.ok) {
    let msg = "Something went wrong. Please try again.";
    try {
      const j = await res.json();
      if (typeof j.detail === "string") msg = j.detail;
    } catch { /* keep default message */ }
    throw new Error(msg);
  }
  return res.json();
}

async function request(path, options) {
  try {
    return await parse(await fetch(`${API}${path}`, options));
  } catch (e) {
    if (e instanceof TypeError) throw new Error("Cannot reach the server. Is the backend running on port 8000?");
    throw e;
  }
}

export function predict(file) {
  const body = new FormData();
  body.append("file", file);
  return request("/api/predict", { method: "POST", body });
}
export const getModelInfo = () => request("/api/model-info");
export const assetUrl = (name) => `${API}/api/model-assets/${name}`;
