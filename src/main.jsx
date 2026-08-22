import React from "react";
import ReactDOM from "react-dom/client";
import { ClerkProvider } from "@clerk/clerk-react";
import App from "./App.jsx";
import "./index.css";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

// Auto-detect if running on a vercel.app host to use Clerk app-origin proxy
const isVercelHost = typeof window !== "undefined" && window.location.hostname.includes("vercel.app");
const proxyUrl = import.meta.env.VITE_CLERK_PROXY_URL || (isVercelHost ? "/__clerk" : undefined);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {PUBLISHABLE_KEY ? (
      <ClerkProvider
        publishableKey={PUBLISHABLE_KEY}
        proxyUrl={proxyUrl}
        afterSignOutUrl="/"
      >
        <App />
      </ClerkProvider>
    ) : (
      <App />
    )}
  </React.StrictMode>
);
