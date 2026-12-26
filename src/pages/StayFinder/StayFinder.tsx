
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import "./StayFinder.css";

type StayRow = {
  id: number;
  name: string | null;
  stay_type: string | null;
  description: string | null;
  address: string | null;
  price_per_night: number | null;
  contact_number: string | null;
  website_url: string | null;
  image_url: string | null;
  amenities: string[] | null;
  rating: number | null;
  regions: { name: string } | null;
  destinations: { name: string } | null;
};

type Stay = {
  id: number;
  name: string;
  location: string;
  area: string;
  type: string;
  price: number;
  rating: number | null;
  amenities: string[];
  image: string;
  description: string;
  contact: string;
  website: string;
  address: string;
};

const fallbackImage =
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d";

function StayFinder() {
  const [stays, setStays] = useState<Stay[]>([]);
  const [search, setSearch] = useState("");
  const [area, setArea] = useState("All Areas");
  const [type, setType] = useState("All Types");
  const [maxPrice, setMaxPrice] = useState("5000");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStays();
  }, []);

  async function fetchStays() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("stays")
      .select(`
        id,
        name,
        stay_type,
        description,
        address,
        price_per_night,
        contact_number,
        website_url,
        image_url,
        amenities,
        rating,
        regions ( name ),
        destinations ( name )
      `)
      .eq("is_active", true)
      .order("id", { ascending: true });

    if (error) {
      console.error("STAYS FETCH ERROR:", error);
      setError(error.message);
      setLoading(false);
      return;
    }

    const rows = (data ?? []) as unknown as StayRow[];

    const formattedStays: Stay[] = rows.map((item) => ({
      id: item.id,
      name: item.name || "Unnamed Stay",
      location: item.destinations?.name || item.regions?.name || "Sindhudurg",
      area: item.regions?.name || "Sindhudurg",
      type: item.stay_type || "Homestay",
      price: Number(item.price_per_night || 0),
      rating: item.rating === null ? null : Number(item.rating),
      amenities: item.amenities || [],
      image: item.image_url || fallbackImage,
      description: item.description || "Enjoy a comfortable stay in Sindhudurg.",
      contact: item.contact_number || "",
      website: item.website_url || "",
      address: item.address || "",
    }));

    setStays(formattedStays);
    setLoading(false);
  }

  const filteredStays = useMemo(() => {
    return stays.filter((stay) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        stay.name.toLowerCase().includes(searchText) ||
        stay.location.toLowerCase().includes(searchText) ||
        stay.area.toLowerCase().includes(searchText);

      const matchesArea =
        area === "All Areas" || stay.area === area;

      const matchesType =
        type === "All Types" ||
        stay.type.toLowerCase() === type.toLowerCase();

      const matchesPrice =
        maxPrice === "5000" || stay.price <= Number(maxPrice);

      return (
        matchesSearch &&
        matchesArea &&
        matchesType &&
        matchesPrice
      );
    });
  }, [stays, search, area, type, maxPrice]);

  function clearFilters() {
    setSearch("");
    setArea("All Areas");
    setType("All Types");
    setMaxPrice("5000");
  }

  return (
    <main className="stay-page">

      <section className="stay-hero">
        <div className="stay-hero-overlay">
          <span className="stay-eyebrow">
            YOUR PERFECT STAY AWAITS
          </span>

          <h1>Find Your Perfect Stay</h1>

          <p>
            Discover beautiful hotels, resorts and homestays
            across the coastal beauty of Sindhudurg.
          </p>
        </div>
      </section>

      <section className="stay-content">

        <div className="stay-heading">
          <span>STAY YOUR WAY</span>
          <h2>Explore Places to Stay</h2>
          <p>
            Find a comfortable place for your next adventure.
          </p>
        </div>

        <div className="stay-filters">

          <div className="stay-filter-field">
            <label>Search Stay</label>
            <input
              type="text"
              placeholder="Search by name or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="stay-filter-field">
            <label>Choose Area</label>
            <select
              value={area}
              onChange={(e) => setArea(e.target.value)}
            >
              <option>All Areas</option>
              <option>Malvan</option>
              <option>Devgad</option>
              <option>Sawantwadi</option>
              <option>Vengurla</option>
              <option>Kudal</option>
              <option>Kankavli</option>
              <option>Dodamarg</option>
              <option>Vaibhavwadi</option>
            </select>
          </div>

          <div className="stay-filter-field">
            <label>Stay Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option>All Types</option>
              <option>Hotel</option>
              <option>Resort</option>
              <option>Homestay</option>
            </select>
          </div>

          <div className="stay-filter-field">
            <label>Maximum Price / Night</label>
            <select
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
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
          <h3>Available Stays</h3>
          <span>
            {loading ? "Loading..." : `${filteredStays.length} stays found`}
          </span>
        </div>

        {loading ? (
          <div className="stay-empty">
            <h3>Finding your perfect stay...</h3>
            <p>Please wait while we load stays from Tripora.</p>
          </div>
        ) : error ? (
          <div className="stay-empty">
            <h3>Unable to load stays</h3>
            <p>{error}</p>
            <button onClick={fetchStays}>
              Try Again
            </button>
          </div>
        ) : filteredStays.length > 0 ? (

          <div className="stay-grid">

            {filteredStays.map((stay) => {
              const mapsUrl = stay.address
                ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stay.address)}`
                : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stay.name + " " + stay.location + " Sindhudurg")}`;

              return (
                <article className="stay-card" key={stay.id}>

                  <div className="stay-image-wrapper">
                    <img
                      src={stay.image}
                      alt={stay.name}
                      onError={(e) => {
                        e.currentTarget.src = fallbackImage;
                      }}
                    />

                    <span className="stay-type-badge">
                      {stay.type}
                    </span>
                  </div>

                  <div className="stay-card-content">

                    <div className="stay-location">
                      📍 {stay.location}, {stay.area}
                    </div>

                    <h3>{stay.name}</h3>

                    <p>{stay.description}</p>

                    <div className="stay-rating">
                      {stay.rating !== null
                        ? `★ ${stay.rating}`
                        : "Rating not available"}
                    </div>

                    <div className="stay-amenities">
                      {stay.amenities.map((amenity) => (
                        <span key={amenity}>{amenity}</span>
                      ))}
                    </div>

                    <div className="stay-card-bottom">
                      <div>
                        <strong>
                          {stay.price > 0
                            ? `₹${stay.price.toLocaleString("en-IN")}`
                            : "Price on request"}
                        </strong>
                        {stay.price > 0 && (
                          <span>/ night</span>
                        )}
                      </div>

                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View Location ↗
                      </a>
                    </div>

                    {stay.contact && (
                      <p className="stay-contact">
                        Contact: {stay.contact}
                      </p>
                    )}

                    {stay.website && (
                      <a
                        href={stay.website}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Visit Website ↗
                      </a>
                    )}

                  </div>
                </article>
              );
            })}

          </div>

        ) : (

          <div className="stay-empty">
            <h3>No stays found</h3>
            <p>Try changing your search or filters.</p>

            <button onClick={clearFilters}>
              Clear Filters
            </button>
          </div>

        )}

      </section>

      <section className="stay-help">
        <h2>Still Planning Your Trip?</h2>
        <p>
          Explore destinations and create your own travel itinerary.
        </p>
        <Link to="/plan">Plan My Trip →</Link>
      </section>

    </main>
  );
}

export default StayFinder;
