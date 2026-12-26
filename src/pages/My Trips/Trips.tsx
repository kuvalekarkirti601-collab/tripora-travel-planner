import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import "./Trips.css";

type Destination = {
  name: string;
  area: string;
  description: string;
  interests: string[];
  mapQuery: string;
};

type TripData = {
  location: string;
  duration: string;
  travellers: string;
  budget: string;
  interest: string;
  stayType: string;
  area: string;
  guests: string;
  nights: string;
  stayBudget: string;
  amenities: string[];
  destinations: Destination[];
};

type TripRow = {
  id: number;
  created_at: string;
  title: string | null;
  duration_days: number | null;
  travellers: number | null;
  total_budget: number | null;
  details: TripData | null;
};

type SortOption = "newest" | "oldest" | "budget-low" | "budget-high";

function MyTrips() {
  const [savedTrips, setSavedTrips] = useState<TripRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTripId, setSelectedTripId] = useState<number | null>(null);
  const [tripToDelete, setTripToDelete] = useState<TripRow | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("newest");

  const navigate = useNavigate();

  useEffect(() => {
    loadSavedTrips();
  }, []);

  async function loadSavedTrips() {
    setIsLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setSavedTrips([]);
      setIsLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("trip")
      .select("id, created_at, title, duration_days, travellers, total_budget, details")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("LOAD TRIPS ERROR:", error);
      alert("Trips load failed: " + error.message);
      setSavedTrips([]);
    } else {
      setSavedTrips((data as TripRow[]) || []);
    }

    setIsLoading(false);
  }

  function openTrip(trip: TripRow) {
    if (!trip.details) {
      alert("या trip ची माहिती उपलब्ध नाही.");
      return;
    }

    sessionStorage.removeItem("triporaEditingTripId");
    sessionStorage.setItem("triporaTripRowId", String(trip.id));
    sessionStorage.setItem("triporaCurrentPlan", JSON.stringify(trip.details));
    navigate("/itinerary");
  }

  function editTrip(trip: TripRow) {
    if (!trip.details) {
      alert("या trip ची माहिती उपलब्ध नाही.");
      return;
    }

    sessionStorage.setItem("triporaEditingTripId", String(trip.id));
    sessionStorage.setItem("triporaTripRowId", String(trip.id));
    sessionStorage.setItem("triporaCurrentPlan", JSON.stringify(trip.details));
    navigate("/plan");
  }

  async function deleteTrip() {
    if (!tripToDelete) return;

    const { error } = await supabase
      .from("trip")
      .delete()
      .eq("id", tripToDelete.id);

    if (error) {
      console.error("DELETE TRIP ERROR:", error);
      alert("Delete failed: " + error.message);
      return;
    }

    setSavedTrips((current) =>
      current.filter((item) => item.id !== tripToDelete.id)
    );

    if (selectedTripId === tripToDelete.id) {
      setSelectedTripId(null);
    }

    setTripToDelete(null);
  }

  function getArea(trip: TripRow) {
    return trip.details?.area || "Sindhudurg";
  }

  function getBudget(trip: TripRow) {
    return Number(trip.total_budget) || 0;
  }

  const filteredTrips = savedTrips
    .filter((trip) => {
      const search = searchTerm.trim().toLowerCase();

      if (!search) return true;

      const searchableText = [
        getArea(trip),
        trip.details?.location,
        trip.details?.interest,
        trip.details?.duration,
        trip.details?.stayType,
        trip.title,
        ...(trip.details?.destinations || []).map((place) => place.name),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(search);
    })
    .sort((a, b) => {
      switch (sortOption) {
        case "oldest":
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        case "budget-low":
          return getBudget(a) - getBudget(b);
        case "budget-high":
          return getBudget(b) - getBudget(a);
        case "newest":
        default:
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      }
    });

  return (
    <main className="my-trips-page">
      <section className="my-trips-hero">
        <span>YOUR TRAVEL COLLECTION</span>
        <h1>
          Every Journey,
          <br />
          <em>Worth Remembering.</em>
        </h1>
        <p>
          Your saved adventures, all in one place.
          Continue planning your next beautiful journey.
        </p>
        <Link to="/plan" className="my-trips-primary-btn">
          Plan a New Trip →
        </Link>
      </section>

      <section className="my-trips-container">
        <div className="my-trips-heading">
          <div>
            <span className="my-trips-label">YOUR COLLECTION</span>
            <h2>My Saved Trips</h2>
            <p>
              {savedTrips.length} saved{" "}
              {savedTrips.length === 1 ? "trip" : "trips"}
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="empty-trips">
            <h3>Loading your trips...</h3>
          </div>
        ) : savedTrips.length === 0 ? (
          <div className="empty-trips">
            <div className="empty-trips-icon">✈</div>
            <h3>Your next adventure starts here.</h3>
            <p>
              You haven't saved any trips yet.
              Create your first travel plan and save it here.
            </p>
            <Link to="/plan" className="my-trips-primary-btn">
              Create Your First Trip →
            </Link>
          </div>
        ) : (
          <>
            <div className="trips-toolbar">
              <div className="trips-search-box">
                <span className="trips-search-icon">⌕</span>
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search by area, location, interest..."
                  aria-label="Search saved trips"
                />

                {searchTerm && (
                  <button
                    type="button"
                    className="clear-trip-search"
                    onClick={() => setSearchTerm("")}
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>

              <div className="trips-sort-box">
                <label htmlFor="trip-sort">Sort by</label>
                <select
                  id="trip-sort"
                  value={sortOption}
                  onChange={(event) =>
                    setSortOption(event.target.value as SortOption)
                  }
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="budget-low">Budget: Low to High</option>
                  <option value="budget-high">Budget: High to Low</option>
                </select>
              </div>
            </div>

            <p className="trip-search-count">
              Showing {filteredTrips.length} of {savedTrips.length}{" "}
              {savedTrips.length === 1 ? "trip" : "trips"}
            </p>

            {filteredTrips.length === 0 ? (
              <div className="no-trips-found">
                <div>⌕</div>
                <h3>No trips found</h3>
                <p>
                  We couldn't find any trips matching "{searchTerm}".
                  Try another search.
                </p>
                <button type="button" onClick={() => setSearchTerm("")}>
                  Clear Search
                </button>
              </div>
            ) : (
              <div className="saved-trips-grid">
                {filteredTrips.map((trip) => (
                  <article className="saved-trip-card" key={trip.id}>
                    <div className="saved-trip-top">
                      <span className="saved-trip-tag">{getArea(trip)}</span>

                      <button
                        className="delete-trip-btn"
                        type="button"
                        onClick={() => setTripToDelete(trip)}
                        aria-label="Delete saved trip"
                        title="Delete trip"
                      >
                        ×
                      </button>
                    </div>

                    <div className="saved-trip-content">
                      <h3>{getArea(trip)} Adventure</h3>

                      <p>Starting from: {trip.details?.location || "—"}</p>

                      <div className="saved-trip-info">
                        <span>◷ {trip.details?.duration || trip.duration_days}</span>
                        <span>♙ {trip.details?.travellers || trip.travellers} travellers</span>
                        <span>₹{trip.details?.budget || trip.total_budget}</span>
                      </div>

                      <p className="saved-trip-interest">
                        Interest: {trip.details?.interest || "—"}
                      </p>

                      <p className="saved-trip-date">
                        Saved on: {new Date(trip.created_at).toLocaleDateString()}
                      </p>

                      <div className="saved-trip-actions">
                        <button type="button" onClick={() => openTrip(trip)}>
                          Open Itinerary →
                        </button>

                        <button
                          type="button"
                          className="view-details-btn"
                          onClick={() =>
                            setSelectedTripId(
                              selectedTripId === trip.id ? null : trip.id
                            )
                          }
                        >
                          {selectedTripId === trip.id ? "Hide Details" : "View Details"}
                        </button>

                        <button
                          type="button"
                          className="view-details-btn"
                          onClick={() => editTrip(trip)}
                        >
                          Edit Trip ✎
                        </button>
                      </div>

                      {selectedTripId === trip.id && trip.details && (
                        <div className="saved-trip-details">
                          <p><strong>Stay:</strong> {trip.details.stayType}</p>
                          <p><strong>Guests:</strong> {trip.details.guests}</p>
                          <p><strong>Nights:</strong> {trip.details.nights}</p>
                          <p><strong>Stay Budget:</strong> ₹{trip.details.stayBudget}</p>
                          <p>
                            <strong>Amenities:</strong>{" "}
                            {trip.details.amenities?.join(", ") || "No preference"}
                          </p>
                          <p>
                            <strong>Places:</strong>{" "}
                            {trip.details.destinations
                              ?.map((place) => place.name)
                              .join(", ") || "No destinations"}
                          </p>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </section>

      {tripToDelete && (
        <div className="delete-confirm-overlay" onClick={() => setTripToDelete(null)}>
          <div
            className="delete-confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="delete-confirm-icon">!</div>

            <h2 id="delete-modal-title">Delete this trip?</h2>

            <p>
              Are you sure you want to delete your{" "}
              <strong>{getArea(tripToDelete)} Adventure</strong>?
              This action cannot be undone.
            </p>

            <div className="delete-confirm-actions">
              <button
                type="button"
                className="cancel-delete-btn"
                onClick={() => setTripToDelete(null)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="confirm-delete-btn"
                onClick={deleteTrip}
              >
                Yes, Delete Trip
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default MyTrips;