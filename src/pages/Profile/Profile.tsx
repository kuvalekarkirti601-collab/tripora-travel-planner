
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
  });

  useEffect(() => {
    const savedUser = localStorage.getItem("triporaUser");
    const isLoggedIn = localStorage.getItem("triporaLoggedIn");

    if (!savedUser || isLoggedIn !== "true") {
      navigate("/login");
      return;
    }

    const parsedUser = JSON.parse(savedUser);

    setUser({
      name: parsedUser.name || "Traveller",
      email: parsedUser.email || "",
    });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("triporaLoggedIn");
    navigate("/");
  };

  return (
    <main className="profile-page">
      <section className="profile-card">
        <div className="profile-avatar">
          {user.name ? user.name.charAt(0).toUpperCase() : "T"}
        </div>

        <p className="profile-label">WELCOME TO TRIPORA</p>

        <h1>Hello, {user.name}!</h1>

        <p className="profile-description">
          Your travel journey starts here. Discover new places
          and create beautiful memories.
        </p>

        <div className="profile-details">
          <div className="profile-detail">
            <span>Full Name</span>
            <strong>{user.name}</strong>
          </div>

          <div className="profile-detail">
            <span>Email Address</span>
            <strong>{user.email}</strong>
          </div>
        </div>

        <button
          className="profile-plan-button"
          onClick={() => navigate("/plan")}
        >
          Plan a New Trip
        </button>

        <button
          className="profile-logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>

        <p className="profile-footer">
          Discover. Plan. Explore.
        </p>
      </section>
    </main>
  );
}

export default Profile;
