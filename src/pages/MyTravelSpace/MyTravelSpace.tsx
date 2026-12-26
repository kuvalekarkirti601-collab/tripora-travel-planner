
import { useState } from "react";
import MyTrips from "../My Trips/Trips";
import Favorites from "../Favourites/Favorites";
import "./MyTravelSpace.css";

type TravelTab = "trips" | "favorites";

function MyTravelSpace() {
  const [activeTab, setActiveTab] = useState<TravelTab>("trips");

  return (
    <main className="my-travel-space">
      <section className="travel-space-hero">
        <span>YOUR PERSONAL TRAVEL COLLECTION</span>

        <h1>
          My Travel <em>Space.</em>
        </h1>

        <p>
          All your saved journeys and favourite destinations,
          together in one beautiful place.
        </p>

        <div className="travel-space-tabs">
          <button
            type="button"
            className={activeTab === "trips" ? "active" : ""}
            onClick={() => setActiveTab("trips")}
          >
            ✈ My Trips
          </button>

          <button
            type="button"
            className={activeTab === "favorites" ? "active" : ""}
            onClick={() => setActiveTab("favorites")}
          >
            ♡ My Favorites
          </button>
        </div>
      </section>

      <section className="travel-space-content">
        {activeTab === "trips" ? <MyTrips /> : <Favorites />}
      </section>
    </main>
  );
}

export default MyTravelSpace;
