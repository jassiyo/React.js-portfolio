// Backend URL. Set REACT_APP_API_URL in .env (e.g. your Render URL) before `npm run deploy`.
// Unset in a production build = no backend: the site shows the bundled content.
const fallback = process.env.NODE_ENV === "development" ? "http://localhost:5000" : "";
export const API = (process.env.REACT_APP_API_URL || fallback).replace(/\/$/, "");
