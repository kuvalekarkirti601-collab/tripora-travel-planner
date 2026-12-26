import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (password.length < 6) {
      alert("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      // 1. Create the auth user
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: {
            full_name: cleanName,
          },
        },
      });

      if (error) {
        console.error("SUPABASE SIGNUP ERROR:", error);
        alert("SUPABASE ERROR: " + error.message);
        return;
      }

      console.log("SUPABASE SIGNUP RESPONSE:", data);

      if (!data.user) {
        alert("Supabase did not return a user. Please try again.");
        return;
      }

      // 2. Make sure we have a session (needed so auth.uid() works for RLS)
      let userId = data.user.id;

      if (!data.session) {
        const { data: signInData, error: signInError } =
          await supabase.auth.signInWithPassword({
            email: cleanEmail,
            password,
          });

        if (signInError) {
          console.error("LOGIN AFTER SIGNUP ERROR:", signInError);
          alert(
            "Account created, but login failed: " +
              signInError.message +
              ". Jar email confirmation ON asel tar confirm karun parat login kara."
          );
          return;
        }

        userId = signInData.user.id;
      }

      // 3. Create profile now that we have a session
      const { error: profileError } = await supabase
        .from("profiles")
        .upsert(
          {
            auth_user_id: userId,
            full_name: cleanName,
            email: cleanEmail,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "auth_user_id" }
        );

      if (profileError) {
        console.error("PROFILE ERROR:", profileError);
        alert("Profile setup failed: " + profileError.message);
        return;
      }

      localStorage.setItem("triporaLoggedIn", "true");
      localStorage.setItem(
        "triporaUser",
        JSON.stringify({
          name: cleanName,
          email: cleanEmail,
        })
      );

      alert("Your Tripora account has been created successfully!");
      navigate("/profile");
    } catch (error) {
      console.error("SIGNUP EXCEPTION:", error);

      const message =
        error instanceof Error ? error.message : "Unknown signup error.";

      alert("SIGNUP FAILED: " + message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-image signup-image">
        <div>
          <span>JOIN THE JOURNEY</span>
          <h1>Explore More. Experience More.</h1>
          <p>Your journey, your story, your Tripora.</p>
        </div>
      </section>

      <section className="auth-form-section">
        <div className="auth-form-box">
          <Link to="/" className="auth-logo">
            tripora<span>.</span>
          </Link>

          <span className="auth-tag">CREATE YOUR ACCOUNT</span>
          <h2>Start your journey</h2>
          <p className="auth-description">
            Join Tripora and plan your next adventure.
          </p>

          <form onSubmit={handleSignup}>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />

            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account →"}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>

          <Link to="/" className="auth-back">
            ← Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Signup;