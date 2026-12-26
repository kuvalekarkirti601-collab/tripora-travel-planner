
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./Explore.css";

const regions = [
  { name: "Kharepatan", description: "Discover peaceful countryside and local culture.", number: "01" },
  { name: "Vaibhavwadi", description: "Explore green landscapes and beautiful nature.", number: "02" },
  { name: "Malvan", description: "Experience beaches, coastal beauty and adventure.", number: "03" },
  { name: "Devgad", description: "Discover scenic coastlines and the famous Alphonso region.", number: "04" },
  { name: "Sawantwadi", description: "Explore traditional art, culture and heritage.", number: "05" },
  { name: "Vengurla", description: "Enjoy peaceful beaches and natural beauty.", number: "06" },
  { name: "Kudal", description: "Discover local markets and authentic Konkan life.", number: "07" },
  { name: "Dodamarg", description: "Experience lush greenery and beautiful landscapes.", number: "08" },
];

const places = [
  { name: "Tarkarli Beach", area: "Malvan", type: "Beach", description: "Enjoy crystal-clear water, beautiful coastline and water sports.", search: "Tarkarli Beach Sindhudurg" },
  { name: "Sindhudurg Fort", area: "Malvan", type: "Fort", description: "Explore the historic sea fort surrounded by the Arabian Sea.", search: "Sindhudurg Fort Maharashtra" },
  { name: "Kunkeshwar Temple", area: "Devgad", type: "Temple", description: "Discover a beautiful Shiva temple beside the Arabian Sea.", search: "Kunkeshwar Temple Devgad" },
  { name: "Vengurla Lighthouse", area: "Vengurla", type: "Viewpoint", description: "Experience scenic coastal views and peaceful surroundings.", search: "Vengurla Lighthouse" },
  { name: "Sawantwadi Palace", area: "Sawantwadi", type: "Heritage", description: "Discover royal heritage, traditional art and local culture.", search: "Sawantwadi Palace" },
  { name: "Tilari Dam", area: "Dodamarg", type: "Nature", description: "Enjoy green landscapes and peaceful natural surroundings.", search: "Tilari Dam Sindhudurg" },
  { name: "Vijaydurg Fort", area: "Devgad", type: "Fort", description: "Explore a historic coastal fort with fascinating sea views.", search: "Vijaydurg Fort" },
  { name: "Nivati Beach", area: "Vengurla", type: "Beach", description: "Relax at a scenic and peaceful Konkan beach.", search: "Nivati Beach Sindhudurg" },
];

type Stay = {
  id: number;
  name: string;
  location: string;
  area: string;
  type: string;
  price: number;
  rating: number;
  amenities: string[];
  image: string;
  description: string;
  mapsUrl: string;
};

const stays: Stay[] = [
  {
    id: 1,
    name: "Coastal Paradise Resort",
    location: "Tarkarli",
    area: "Malvan",
    type: "Resort",
    price: 2500,
    rating: 4.7,
    amenities: ["Swimming Pool", "Wi-Fi", "Restaurant"],
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d",
    description: "A relaxing coastal-style stay near the beautiful beaches of Tarkarli.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Resorts+in+Tarkarli+Sindhudurg",
  },
  {
    id: 2,
    name: "Sea View Homestay",
    location: "Devbag",
    area: "Malvan",
    type: "Homestay",
    price: 1500,
    rating: 4.5,
    amenities: ["Sea View", "Home Food", "Parking"],
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c",
    description: "Enjoy a peaceful homestay experience with coastal surroundings.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Homestays+in+Devbag+Sindhudurg",
  },
  {
    id: 3,
    name: "Green Valley Stay",
    location: "Sawantwadi",
    area: "Sawantwadi",
    type: "Homestay",
    price: 1200,
    rating: 4.4,
    amenities: ["Garden", "Wi-Fi", "Parking"],
    image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8",
    description: "A calm nature-inspired stay surrounded by greenery.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Homestays+in+Sawantwadi+Sindhudurg",
  },
  {
    id: 4,
    name: "Devgad Coastal Retreat",
    location: "Devgad",
    area: "Devgad",
    type: "Resort",
    price: 2200,
    rating: 4.6,
    amenities: ["Restaurant", "Parking", "Garden"],
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9",
    description: "A peaceful retreat to explore the coastal beauty of Devgad.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Resorts+in+Devgad+Sindhudurg",
  },
  {
    id: 5,
    name: "Vengurla Nature Retreat",
    location: "Vengurla",
    area: "Vengurla",
    type: "Resort",
    price: 2800,
    rating: 4.8,
    amenities: ["Garden", "Restaurant", "Wi-Fi"],
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    description: "Experience a relaxing holiday surrounded by natural beauty.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Resorts+in+Vengurla+Sindhudurg",
  },
  {
    id: 6,
    name: "Kudal Comfort Stay",
    location: "Kudal",
    area: "Kudal",
    type: "Hotel",
    price: 1000,
    rating: 4.2,
    amenities: ["Wi-Fi", "Parking", "Room Service"],
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791",
    description: "A convenient stay for travellers exploring the Kudal region.",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Hotels+in+Kudal+Sindhudurg",
  },
];

function Explore() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedArea, setSelectedArea] = useState("All");
  const [selectedPlace, setSelectedPlace] = useState(places[0]);

  const [staySearch, setStaySearch] = useState("");
  const [stayArea, setStayArea] = useState("All Areas");
  const [stayType, setStayType] = useState("All Types");
  const [maxPrice, setMaxPrice] = useState("5000");

  // Areas are generated from destinations that actually exist.
  const areas = useMemo(
    () => ["All", ...Array.from(new Set(places.map((place) => place.area)))],
    []
  );

  const filteredRegions = regions.filter((region) =>
    region.name.toLowerCase().includes(searchTerm.toLowerCase().trim())
  );

  const filteredPlaces =
    selectedArea === "All"
      ? places
      : places.filter((place) => place.area === selectedArea);

  const filteredStays = useMemo(() => {
    return stays.filter((stay) => {
      const query = staySearch.toLowerCase().trim();

      const matchesSearch =
        stay.name.toLowerCase().includes(query) ||
        stay.location.toLowerCase().includes(query) ||
        stay.area.toLowerCase().includes(query);

      const matchesArea =
        stayArea === "All Areas" || stay.area === stayArea;

      const matchesType =
        stayType === "All Types" || stay.type === stayType;

      const matchesPrice = stay.price <= Number(maxPrice);

      return matchesSearch && matchesArea && matchesType && matchesPrice;
    });
  }, [staySearch, stayArea, stayType, maxPrice]);

  const openMap = (place: string) => {
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleAreaChange = (area: string) => {
    setSelectedArea(area);

    const firstPlace =
      area === "All"
        ? places[0]
        : places.find((place) => place.area === area);

    if (firstPlace) {
      setSelectedPlace(firstPlace);
    }
  };

  const resetStayFilters = () => {
    setStaySearch("");
    setStayArea("All Areas");
    setStayType("All Types");
    setMaxPrice("5000");
  };

  return (
    <main className="explore-page">

      {/* EXPLORE HERO */}
      <header className="explore-hero">
        <div className="explore-hero-content">
          <p>THE BEAUTY OF KONKAN</p>
          <h1>
            Discover
            <br />
            <span>Sindhudurg.</span>
          </h1>
          <p>
            Eight beautiful regions. Countless experiences.
            Discover destinations, explore the map and find
            a comfortable stay for your journey.
          </p>

          <div className="explore-hero-actions">
            <a href="#regions" className="explore-scroll">
              Explore Regions ↓
            </a>
            <Link to="/plan" className="explore-hero-plan">
              Plan My Trip →
            </Link>
          </div>
        </div>
      </header>

      {/* QUICK NAVIGATION */}
      <nav className="explore-quick-nav">
        <a href="#regions">Explore Regions</a>
        <a href="#destination-map">Interactive Map</a>
        <a href="#stays">Find a Stay</a>
      </nav>

      {/* REGIONS */}
      <section className="regions-section" id="regions">
        <div className="regions-heading">
          <p>FIND YOUR NEXT DESTINATION</p>
          <h2>
            Explore by <span>Region.</span>
          </h2>
          <p>
            Choose a region and discover its unique attractions,
            experiences and hidden gems.
          </p>
        </div>

        <div className="region-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Search a region... e.g. Malvan"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            aria-label="Search regions"
          />
          {searchTerm && (
            <button type="button" onClick={() => setSearchTerm("")}>
              Clear
            </button>
          )}
        </div>

        <div className="regions-grid">
          {filteredRegions.length > 0 ? (
            filteredRegions.map((region) => (
              <article className="region-card" key={region.number}>
                <div className="region-card-top">
                  <span>{region.number}</span>
                  <span>✦</span>
                </div>
                <h3>{region.name}</h3>
                <p>{region.description}</p>
                <Link to={`/explore/${region.name.toLowerCase()}`}>
                  Discover Region →
                </Link>
              </article>
            ))
          ) : (
            <div className="no-regions-found">
              <h3>No regions found</h3>
              <p>Try searching with another region name.</p>
              <button onClick={() => setSearchTerm("")}>
                Show All Regions
              </button>
            </div>
          )}
        </div>

        <p className="region-count">
          Showing {filteredRegions.length} of {regions.length} regions
        </p>
      </section>

      {/* INTERACTIVE MAP */}
      <section className="explore-map-section" id="destination-map">
        <div className="explore-section-heading">
          <span>DISCOVER PLACES</span>
          <h2>Explore Sindhudurg <em>on the Map.</em></h2>
          <p>Select an area and discover places worth visiting.</p>
        </div>

        <div className="map-area-filters">
          {areas.map((area) => (
            <button
              key={area}
              className={selectedArea === area ? "active" : ""}
              onClick={() => handleAreaChange(area)}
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
                <h3>{selectedPlace.name}</h3>
              </div>
              <span className="map-live-label">● Explore</span>
            </div>

            {/* Map automatically updates when destination changes */}
            <iframe
              title={`${selectedPlace.name} Location Map`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                selectedPlace.search
              )}&output=embed`}
              loading="lazy"
              className="real-map-frame"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

            <p className="map-note">
              Showing the map location for {selectedPlace.name}.
              Select another destination to explore its location.
            </p>
          </div>

          <div className="map-place-panel">
            <div className="map-place-heading">
              <span>DESTINATION LIST</span>
              <h3>{filteredPlaces.length} Places to Explore</h3>
            </div>

            <div className="map-place-list">
              {filteredPlaces.length > 0 ? (
                filteredPlaces.map((place) => (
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
                ))
              ) : (
                <p className="map-empty">
                  No listed destinations for this region yet.
                </p>
              )}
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
            Open Location ↗
          </button>
        </div>
      </section>

      {/* STAY FINDER */}
      <section className="explore-stays-section" id="stays">
        <div className="explore-section-heading">
          <span>STAY YOUR WAY</span>
          <h2>Find Your Perfect <em>Stay.</em></h2>
          <p>
            Explore estimated stay recommendations across Sindhudurg.
            Choose a stay that suits your travel style and budget.
          </p>
        </div>

        <div className="stay-filters">
          <div className="stay-filter-field">
            <label htmlFor="stay-search">Search Stay</label>
            <input
              id="stay-search"
              type="text"
              placeholder="Search name or location..."
              value={staySearch}
              onChange={(event) => setStaySearch(event.target.value)}
            />
          </div>

          <div className="stay-filter-field">
            <label htmlFor="stay-area">Choose Area</label>
            <select
              id="stay-area"
              value={stayArea}
              onChange={(event) => setStayArea(event.target.value)}
            >
              <option>All Areas</option>
              {regions.map((region) => (
                <option key={region.name}>{region.name}</option>
              ))}
            </select>
          </div>

          <div className="stay-filter-field">
            <label htmlFor="stay-type">Stay Type</label>
            <select
              id="stay-type"
              value={stayType}
              onChange={(event) => setStayType(event.target.value)}
            >
              <option>All Types</option>
              <option>Hotel</option>
              <option>Resort</option>
              <option>Homestay</option>
            </select>
          </div>

          <div className="stay-filter-field">
            <label htmlFor="stay-price">Maximum Price / Night</label>
            <select
              id="stay-price"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
            >
              <option value="1000">₹1,000</option>
              <option value="1500">₹1,500</option>
              <option value="2000">₹2,000</option>
              <option value="3000">₹3,000</option>
              <option value="5000">₹5,000</option>
            </select>
          </div>
        </div>

        <div className="stay-results-heading">
          <div>
            <h3>Stay Recommendations</h3>
            <span>{filteredStays.length} stays found</span>
          </div>
          <button onClick={resetStayFilters}>Reset Filters</button>
        </div>

        {filteredStays.length > 0 ? (
          <div className="stay-grid">
            {filteredStays.map((stay) => (
              <article className="stay-card" key={stay.id}>
                <div className="stay-image-wrapper">
                  <img src={stay.image} alt={stay.name} loading="lazy" />
                  <span className="stay-type-badge">{stay.type}</span>
                </div>

                <div className="stay-card-content">
                  <div className="stay-location">
                    📍 {stay.location}, Sindhudurg
                  </div>
                  <h3>{stay.name}</h3>
                  <p>{stay.description}</p>

                  <div className="stay-rating">
                    ★ {stay.rating}
                    <span>Sample rating</span>
                  </div>

                  <div className="stay-amenities">
                    {stay.amenities.map((amenity) => (
                      <span key={amenity}>{amenity}</span>
                    ))}
                  </div>

                  <div className="stay-card-bottom">
                    <div>
                      <strong>
                        ₹{stay.price.toLocaleString("en-IN")}
                      </strong>
                      <span>/ night (estimated)</span>
                    </div>
                    <a
                      href={stay.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Location ↗
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="stay-empty">
            <h3>No stays found</h3>
            <p>Try changing your search or filters.</p>
            <button onClick={resetStayFilters}>Clear Filters</button>
          </div>
        )}

        <p className="stay-disclaimer">
          Stay names, prices and ratings shown here are sample recommendations
          for project demonstration. Please verify actual properties,
          availability and prices before making travel arrangements.
          Tripora does not provide direct booking or payment services.
        </p>
      </section>

      {/* FINAL CTA */}
      <section className="explore-cta">
        <p>YOUR KONKAN JOURNEY STARTS HERE</p>
        <h2>
          Not sure where to go?
          <br />
          Let us help you decide.
        </h2>
        <Link to="/plan">Plan My Trip →</Link>
      </section>

    </main>
  );
}

export default Explore;
