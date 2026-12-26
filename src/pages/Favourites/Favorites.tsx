
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Favorites.css";

type FavoritePlace = {
  id: number;
  name: string;
  area: string;
  type: string;
  description: string;
  image: string;
};

function Favorites() {
  const [favorites, setFavorites] = useState<FavoritePlace[]>([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  function loadFavorites() {
    try {
      const saved = localStorage.getItem("triporaFavorites");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setFavorites(parsed);
        }
      }
    } catch (error) {
      console.error("Unable to load favorites:", error);
      setFavorites([]);
    }
  }

  function removeFavorite(id: number) {
    const updated = favorites.filter((place) => place.id !== id);

    try {
      localStorage.setItem(
        "triporaFavorites",
        JSON.stringify(updated)
      );

      setFavorites(updated);
    } catch (error) {
      console.error("Unable to remove favorite:", error);
      alert("Unable to remove favorite. Please try again.");
    }
  }

  return (
    <main className="favorites-page">
      <section className="favorites-hero">
        <span className="favorites-eyebrow">
          YOUR PERSONAL COLLECTION
        </span>

        <h1>
          Places You <span>Love.</span>
        </h1>

        <p>
          Every beautiful destination you love,
          collected in one place.
          Your next adventure starts here.
        </p>

        <a href="#saved-places" className="favorites-hero-btn">
          Explore Favorites ↓
        </a>
      </section>

      <section className="favorites-content" id="saved-places">
        <div className="favorites-heading">
          <div>
            <span>YOUR COLLECTION</span>
            <h2>Saved Destinations</h2>
          </div>

          <p>
            {favorites.length} saved{" "}
            {favorites.length === 1 ? "place" : "places"}
          </p>
        </div>

        {favorites.length === 0 ? (
          <div className="favorites-empty">
            <div className="empty-heart">♡</div>

            <h3>Your collection is waiting.</h3>

            <p>
              You haven't saved any destinations yet.
              Explore beautiful places and tap the heart
              icon to add your favourites here.
            </p>

            <Link to="/explore">
              Discover Destinations →
            </Link>
          </div>
        ) : (
          <div className="favorites-grid">
            {favorites.map((place) => (
              <article className="favorite-card" key={place.id}>
                <div className="favorite-image">
                  <img
                    src={place.image}
                    alt={place.name}
                    loading="lazy"
                  />

                  <button
                    className="remove-favorite"
                    type="button"
                    onClick={() => removeFavorite(place.id)}
                    aria-label={`Remove ${place.name} from favorites`}
                    title="Remove from favorites"
                  >
                    ♥
                  </button>
                </div>

                <div className="favorite-card-content">
                  <span className="favorite-category">
                    {place.area} · {place.type}
                  </span>

                  <h3>{place.name}</h3>

                  <p>{place.description}</p>

                  <div className="favorite-card-actions">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        place.name + " " + place.area + " Sindhudurg"
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View Location ↗
                    </a>

                    <button
                      type="button"
                      onClick={() => removeFavorite(place.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="favorites-bottom-cta">
        <h2>Your next adventure is waiting.</h2>
        <p>Discover more beautiful places across Sindhudurg.</p>

        <Link to="/explore">
          Explore More Places →
        </Link>
      </section>
    </main>
  );
}

export default Favorites;
