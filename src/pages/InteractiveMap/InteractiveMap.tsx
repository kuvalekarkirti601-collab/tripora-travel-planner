
import { useState } from "react";
import { Link } from "react-router-dom";
import "./InteractiveMap.css";

const places = [
  {
    name: "Tarkarli Beach",
    area: "Malvan",
    type: "Beach",
    description: "Enjoy crystal-clear water, beautiful coastline and water sports.",
    search: "Tarkarli Beach Sindhudurg",
  },
  {
    name: "Sindhudurg Fort",
    area: "Malvan",
    type: "Fort",
    description: "Explore the historic sea fort surrounded by the Arabian Sea.",
    search: "Sindhudurg Fort Maharashtra",
  },
  {
    name: "Kunkeshwar Temple",
    area: "Devgad",
    type: "Temple",
    description: "Discover a beautiful Shiva temple beside the Arabian Sea.",
    search: "Kunkeshwar Temple Devgad",
  },
  {
    name: "Vengurla Lighthouse",
    area: "Vengurla",
    type: "Viewpoint",
    description: "Experience scenic coastal views and peaceful surroundings.",
    search: "Vengurla Lighthouse",
  },
  {
    name: "Sawantwadi Palace",
    area: "Sawantwadi",
    type: "Heritage",
    description: "Discover royal heritage, traditional art and local culture.",
    search: "Sawantwadi Palace",
  },
  {
    name: "Tilari Dam",
    area: "Dodamarg",
    type: "Nature",
    description: "Enjoy green landscapes and peaceful natural surroundings.",
    search: "Tilari Dam Sindhudurg",
  },
  {
    name: "Vijaydurg Fort",
    area: "Devgad",
    type: "Fort",
    description: "Explore a historic coastal fort with fascinating sea views.",
    search: "Vijaydurg Fort",
  },
  {
    name: "Nivati Beach",
    area: "Vengurla",
    type: "Beach",
    description: "Relax at a scenic and peaceful Konkan beach.",
    search: "Nivati Beach Sindhudurg",
  },
];

function InteractiveMap() {
  const [selectedArea, setSelectedArea] = useState("All");
  const [selectedPlace, setSelectedPlace] = useState(places[0]);

  const areas = [
    "All",
    "Malvan",
    "Devgad",
    "Vengurla",
    "Sawantwadi",
    "Dodamarg",
  ];

  const filteredPlaces =
    selectedArea === "All"
      ? places
      : places.filter((place) => place.area === selectedArea);

  const openMap = (place: string) => {
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="interactive-map-page">
      <section className="map-hero">
        <span className="map-eyebrow">EXPLORE THE KONKAN</span>
        <h1>Find Your Next <span>Adventure.</span></h1>
        <p>
          Explore the beautiful destinations of Sindhudurg.
          Discover beaches, forts, temples and hidden places.
        </p>
        <div className="map-hero-actions">
          <a href="#map-explorer" className="map-primary-btn">
            Explore Map ↓
          </a>
          <Link to="/plan" className="map-secondary-btn">
            Plan My Trip
          </Link>
        </div>
      </section>

      <section className="map-explorer-section" id="map-explorer">
        <div className="map-section-heading">
          <span>DISCOVER PLACES</span>
          <h2>Explore Sindhudurg</h2>
          <p>Select an area and discover places worth visiting.</p>
        </div>

        <div className="map-area-filters">
          {areas.map((area) => (
            <button
              key={area}
              className={selectedArea === area ? "active" : ""}
              onClick={() => {
                setSelectedArea(area);
                const firstPlace =
                  area === "All"
                    ? places[0]
                    : places.find((place) => place.area === area);
                if (firstPlace) setSelectedPlace(firstPlace);
              }}
            >
              {area}
            </button>
          ))}
        </div>

        <div className="map-content-grid">
          <div className="map-visual-panel">
            <div className="map-panel-heading">
              <div>
                <span>YOUR DESTINATION GUIDE</span>
                <h3>Sindhudurg Explorer</h3>
              </div>
              <span className="map-live-label">● Explore</span>
            </div>

            <iframe
              title="Sindhudurg Tourist Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=73.35%2C15.55%2C74.35%2C16.65&layer=mapnik"
              loading="lazy"
              className="real-map-frame"
            />

            <p className="map-note">
              Select a destination from the list to view it on Google Maps.
            </p>
          </div>

          <div className="map-place-panel">
            <div className="map-place-heading">
              <span>DESTINATION LIST</span>
              <h3>{filteredPlaces.length} Places to Explore</h3>
            </div>

            <div className="map-place-list">
              {filteredPlaces.map((place) => (
                <button
                  key={place.name}
                  className={`map-place-item ${
                    selectedPlace.name === place.name ? "selected" : ""
                  }`}
                  onClick={() => setSelectedPlace(place)}
                >
                  <span className="map-place-icon">📍</span>
                  <span className="map-place-info">
                    <strong>{place.name}</strong>
                    <small>{place.area} · {place.type}</small>
                  </span>
                  <span className="map-place-arrow">→</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="selected-place-card">
          <div>
            <span>YOUR SELECTED DESTINATION</span>
            <h3>{selectedPlace.name}</h3>
            <p>{selectedPlace.description}</p>
            <small>{selectedPlace.area} · {selectedPlace.type}</small>
          </div>
          <button onClick={() => openMap(selectedPlace.search)}>
            Open Directions ↗
          </button>
        </div>
      </section>
    </main>
  );
}

export default InteractiveMap;
