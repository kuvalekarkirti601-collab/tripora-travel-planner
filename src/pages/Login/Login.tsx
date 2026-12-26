
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setLoading(true);

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });

      if (error) throw error;

      const user = data.user;

      if (!user) {
        throw new Error("Unable to get logged-in user.");
      }

      // Check whether the user's profile already exists.
      const { data: profile, error: fetchError } = await supabase
        .from("profiles")
        .select("id")
        .eq("auth_user_id", user.id)
        .maybeSingle();

      if (fetchError) throw fetchError;

      // Create profile if it does not exist.
      if (!profile) {
        const { error: insertError } = await supabase
          .from("profiles")
          .insert({
            auth_user_id: user.id,
            full_name:
              user.user_metadata?.full_name || "",
            email: user.email,
            updated_at: new Date().toISOString(),
          });

        if (insertError) throw insertError;
      }

      localStorage.setItem("triporaLoggedIn", "true");
      localStorage.setItem(
        "triporaUser",
        JSON.stringify({
          name: user.user_metadata?.full_name || "",
          email: user.email,
        })
      );

      alert("Welcome back to Tripora!");
      navigate("/profile");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Login failed.";

      alert(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-image login-image">
        <div>
          <span>WELCOME BACK</span>
          <h1>Your Next Adventure Starts Here.</h1>
          <p>Discover. Plan. Explore.</p>
        </div>
      </section>

      <section className="auth-form-section">
        <div className="auth-form-box">
          <Link to="/" className="auth-logo">
            tripora<span>.</span>
          </Link>

          <span className="auth-tag">WELCOME BACK TRAVELLER</span>
          <h2>Login to your account</h2>
          <p className="auth-description">
            Continue planning your beautiful journeys.
          </p>

          <form onSubmit={handleLogin}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login →"}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account?
            <Link to="/signup"> Create Account</Link>
          </p>

          <Link to="/" className="auth-back">
            ← Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Login;
