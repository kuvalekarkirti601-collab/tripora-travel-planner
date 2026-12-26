import { supabase } from "../../lib/supabase";import { supabase } from "./lib/supabase";

async function testSignup() {
  const { data, error } = await supabase.auth.signUp({
    email: "tripora.test1@gmail.com",
    password: "test12345",
  });
  console.log("TEST DATA:", data);
  console.log("TEST ERROR:", error);
}

testSignup();