/** API base URL (no trailing slash). Set VITE_API_URL when deploying. */
export const API_BASE = (
  import.meta.env.VITE_API_URL ?? "http://localhost:8080/api"
).replace(/\/$/, "");

/** WebSocket / SockJS URL (no trailing slash). Set VITE_WS_URL when deploying. */
export const WS_URL = (
  import.meta.env.VITE_WS_URL ?? "http://localhost:8080/ws"
).replace(/\/$/, "");
