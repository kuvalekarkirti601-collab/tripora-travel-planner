import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import "./Account.css";

type User = {
  name: string;
  email: string;
};

type AccountView = "login" | "signup" | "profile";

function Account() {
  const navigate = useNavigate();
  const location = useLocation();

  const [view, setView] = useState<AccountView>("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [user, setUser] = useState<User>({
    name: "",
    email: "",
  });

  // Supabase session तपासा आणि योग्य view दाखवा
  useEffect(() => {
    let active = true;

    async function checkSession() {
      const { data } = await supabase.auth.getSession();
      const session = data.session;

      if (!active) return;

      if (location.pathname === "/signup") {
        setView("signup");
        return;
      }

      if (location.pathname === "/profile") {
        if (!session) {
          navigate("/login", { replace: true });
          return;
        }

        setUser({
          name: session.user.user_metadata?.full_name || "",
          email: session.user.email || "",
        });
        setView("profile");
        return;
      }

      if (location.pathname === "/account" && session) {
        setUser({
          name: session.user.user_metadata?.full_name || "",
          email: session.user.email || "",
        });
        setView("profile");
        return;
      }

      setView("login");
    }

    checkSession();

    return () => {
      active = false;
    };
  }, [location.pathname, navigate]);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });

    if (error) {
      alert("Login failed: " + error.message);
      return;
    }

    const loggedInUser = data.user;

    // Profile नसेल तर बनवा
    const { data: profile, error: fetchError } = await supabase
      .from("profiles")
      .select("id")
      .eq("auth_user_id", loggedInUser.id)
      .maybeSingle();

    if (fetchError) {
      alert("Profile check failed: " + fetchError.message);
      return;
    }

    if (!profile) {
      const { error: insertError } = await supabase
        .from("profiles")
        .insert({
          auth_user_id: loggedInUser.id,
          full_name: loggedInUser.user_metadata?.full_name || "",
          email: loggedInUser.email,
          updated_at: new Date().toISOString(),
        });

      if (insertError) {
        alert("Profile setup failed: " + insertError.message);
        return;
      }
    }

    localStorage.setItem("triporaLoggedIn", "true");

    setUser({
      name: loggedInUser.user_metadata?.full_name || "",
      email: loggedInUser.email || "",
    });

    alert("Welcome back to Tripora!");
    navigate("/account");
  }

  async function handleSignup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (password.length < 6) {
      alert("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    // 1. Auth user बनवा
    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: {
        data: { full_name: cleanName },
      },
    });

    if (error) {
      alert("Signup failed: " + error.message);
      return;
    }

    if (!data.user) {
      alert("Supabase did not return a user. Please try again.");
      return;
    }

    // 2. Session नसेल तर (email confirmation ON असल्यास) लगेच login करा
    let userId = data.user.id;

    if (!data.session) {
      const { data: signInData, error: signInError } =
        await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });

      if (signInError) {
        alert(
          "Account created, but login failed: " +
            signInError.message +
            ". Confirm email OFF करा किंवा email confirm करून login करा."
        );
        return;
      }

      userId = signInData.user.id;
    }

    // 3. Profile बनवा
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
      alert("Profile setup failed: " + profileError.message);
      return;
    }

    localStorage.setItem("triporaLoggedIn", "true");

    setUser({ name: cleanName, email: cleanEmail });
    alert("Your Tripora account has been created!");
    navigate("/account");
  }

  async function handleLogout() {
    await supabase.auth.signOut();

    localStorage.removeItem("triporaLoggedIn");
    setUser({ name: "", email: "" });
    setEmail("");
    setPassword("");
    navigate("/account");
  }

  function changeView(nextView: AccountView) {
    if (nextView === "signup") {
      navigate("/signup");
    } else if (nextView === "login") {
      navigate("/login");
    } else {
      navigate("/profile");
    }
  }

  return (
    <main className="account-page">
      {view === "profile" ? (
        <section className="account-profile">
          <div className="account-profile-card">
            <div className="account-avatar">
              {user.name ? user.name.charAt(0).toUpperCase() : "T"}
            </div>

            <p className="account-profile-label">WELCOME TO TRIPORA</p>

            <h1>Hello, {user.name || "Traveller"}!</h1>

            <p className="account-profile-description">
              Your travel journey starts here. Discover new places
              and create beautiful memories.
            </p>

            <div className="account-profile-details">
              <div className="account-profile-detail">
                <span>Full Name</span>
                <strong>{user.name}</strong>
              </div>

              <div className="account-profile-detail">
                <span>Email Address</span>
                <strong>{user.email}</strong>
              </div>
            </div>

            <button
              className="account-plan-button"
              onClick={() => navigate("/plan")}
            >
              Plan a New Trip →
            </button>

            <button
              className="account-logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>

            <p className="account-profile-footer">
              Discover. Plan. Explore.
            </p>
          </div>
        </section>
      ) : (
        <div className="account-auth-layout">
          <section
            className={`account-image ${
              view === "signup" ? "account-signup-image" : ""
            }`}
          >
            <div className="account-image-content">
              <span>
                {view === "signup" ? "JOIN THE JOURNEY" : "WELCOME BACK"}
              </span>

              <h1>
                {view === "signup"
                  ? "Explore More. Experience More."
                  : "Your Next Adventure Starts Here."}
              </h1>

              <p>
                {view === "signup"
                  ? "Your journey, your story, your Tripora."
                  : "Discover. Plan. Explore."}
              </p>
            </div>
          </section>

          <section className="account-form-section">
            <div className="account-form-box">
              <Link to="/" className="account-logo">
                tripora<span>.</span>
              </Link>

              {view === "login" ? (
                <>
                  <span className="account-tag">
                    WELCOME BACK TRAVELLER
                  </span>

                  <h2>Login to your account</h2>

                  <p className="account-description">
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

                    <div className="account-password-wrapper">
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

                    <button type="submit" className="account-submit">
                      Login →
                    </button>
                  </form>

                  <p className="account-switch">
                    Don't have an account?
                    <button onClick={() => changeView("signup")}>
                      Create Account
                    </button>
                  </p>
                </>
              ) : (
                <>
                  <span className="account-tag">
                    CREATE YOUR ACCOUNT
                  </span>

                  <h2>Start your journey</h2>

                  <p className="account-description">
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

                    <button type="submit" className="account-submit">
                      Create Account →
                    </button>
                  </form>

                  <p className="account-switch">
                    Already have an account?
                    <button onClick={() => changeView("login")}>
                      Login
                    </button>
                  </p>
                </>
              )}

              <Link to="/" className="account-back">
                ← Back to Home
              </Link>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default Account;