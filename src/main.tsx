import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { supabase } from "./lib/supabase";

// Supabase connection test
supabase
  .from("regions")
  .select("id")
  .limit(1)
  .then(({ data, error }) => {
    if (error) {
      console.error("Supabase connection failed:", error.message);
    } else {
      console.log("Supabase connected successfully!", data);
    }
  });

// Signup test


// React application
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);