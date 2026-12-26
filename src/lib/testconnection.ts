
import { supabase } from "./lib/supabase";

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