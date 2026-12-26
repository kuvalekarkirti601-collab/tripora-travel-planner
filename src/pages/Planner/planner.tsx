import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import "./Planner.css";
import { supabase } from "../../lib/supabase";

type Destination = {
  name: string;
  area: string;
  description: string;
  interests: string[];
  mapQuery: string;
};

type SavedTripData = {
  location?: string;
  duration?: string;
  travellers?: string;
  budget?: string;
  interest?: string;
  stayType?: string;
  area?: string;
  guests?: string;
  nights?: string;
  stayBudget?: string;
  amenities?: string[];
  adventureActivities?: string[];
};

const destinations: Destination[] = [
  {
    name: "Tarkarli Beach",
    area: "Malvan",
    description:
      "Enjoy beautiful coastal views, clear water and beach activities.",
    interests: ["Beaches", "Adventure", "Relaxation"],
    mapQuery: "Tarkarli Beach Malvan Sindhudurg Maharashtra",
  },
  {
    name: "Sindhudurg Fort",
    area: "Malvan",
    description:
      "Explore the historic sea fort and discover the region's heritage.",
    interests: ["History & Culture", "Adventure", "Everything"],
    mapQuery: "Sindhudurg Fort Malvan Maharashtra",
  },
  {
    name: "Devbag Beach",
    area: "Malvan",
    description:
      "A peaceful coastal destination surrounded by natural beauty.",
    interests: ["Beaches", "Nature & Waterfalls", "Relaxation"],
    mapQuery: "Devbag Beach Malvan Maharashtra",
  },
  {
    name: "Devgad Beach",
    area: "Devgad",
    description:
      "Spend a relaxing day enjoying the beautiful Konkan coastline.",
    interests: ["Beaches", "Relaxation"],
    mapQuery: "Devgad Beach Sindhudurg Maharashtra",
  },
  {
    name: "Kunkeshwar Temple",
    area: "Devgad",
    description:
      "Visit a famous coastal temple with a peaceful atmosphere.",
    interests: ["History & Culture", "Relaxation"],
    mapQuery: "Kunkeshwar Temple Devgad Maharashtra",
  },
  {
    name: "Sagareshwar Beach",
    area: "Vengurla",
    description:
      "Enjoy a quiet beach surrounded by greenery and coastal scenery.",
    interests: ["Beaches", "Nature & Waterfalls", "Relaxation"],
    mapQuery: "Sagareshwar Beach Vengurla Maharashtra",
  },
  {
    name: "Vengurla Lighthouse",
    area: "Vengurla",
    description:
      "Discover the coastal landscape and beautiful sea views.",
    interests: ["Beaches", "History & Culture"],
    mapQuery: "Vengurla Lighthouse Maharashtra",
  },
  {
    name: "Sawantwadi Palace",
    area: "Sawantwadi",
    description:
      "Explore local heritage, traditional art and cultural history.",
    interests: ["History & Culture", "Food & Local Experiences"],
    mapQuery: "Sawantwadi Palace Maharashtra",
  },
  {
    name: "Moti Talao",
    area: "Sawantwadi",
    description:
      "Enjoy a relaxing visit around this scenic town lake.",
    interests: ["Nature & Waterfalls", "Relaxation"],
    mapQuery: "Moti Talao Sawantwadi Maharashtra",
  },
  {
    name: "Tilari Dam",
    area: "Dodamarg",
    description:
      "Discover beautiful green surroundings and scenic landscapes.",
    interests: ["Nature & Waterfalls", "Adventure", "Relaxation"],
    mapQuery: "Tilari Dam Dodamarg Maharashtra",
  },
  {
    name: "Vaibhavwadi",
    area: "Vaibhavwadi",
    description:
      "Explore the peaceful countryside and green surroundings.",
    interests: ["Nature & Waterfalls", "Relaxation"],
    mapQuery: "Vaibhavwadi Sindhudurg Maharashtra",
  },
  {
    name: "Kharepatan",
    area: "Kharepatan",
    description:
      "Discover the local atmosphere and countryside of Konkan.",
    interests: ["History & Culture", "Food & Local Experiences"],
    mapQuery: "Kharepatan Sindhudurg Maharashtra",
  },
  {
    name: "Kudal Town",
    area: "Kudal",
    description:
      "Experience local markets, food and everyday Konkan life.",
    interests: ["Food & Local Experiences", "History & Culture"],
    mapQuery: "Kudal Sindhudurg Maharashtra",
  },
];

const availableAdventures = [
  {
    name: "Scuba Diving",
    description: "Discover the fascinating world beneath the waves.",
    icon: "🤿",
    category: "UNDERWATER ADVENTURE",
  },
  {
    name: "Parasailing",
    description: "Experience breathtaking views from above the sea.",
    icon: "🪂",
    category: "WATER SPORTS",
  },
  {
    name: "Jet Ski",
    description: "Add speed and excitement to your coastal escape.",
    icon: "🌊",
    category: "WATER SPORTS",
  },
  {
    name: "Kayaking",
    description: "Explore peaceful waters and beautiful surroundings.",
    icon: "🛶",
    category: "WATER EXPLORATION",
  },
  {
    name: "Banana Boat Ride",
    description: "Share an exciting water adventure with your friends.",
    icon: "🚤",
    category: "GROUP ADVENTURE",
  },
  {
    name: "Trekking",
    description: "Discover scenic trails and beautiful green landscapes.",
    icon: "🥾",
    category: "LAND ADVENTURE",
  },
];

function Planner() {
  const navigate = useNavigate();

  const [location, setLocation] = useState("");
  const [duration, setDuration] = useState("2 Days");
  const [travellers, setTravellers] = useState("2");
  const [budget, setBudget] = useState("");
  const [interest, setInterest] = useState("Beaches");

  const [adventureActivities, setAdventureActivities] = useState<string[]>([]);

  const [stayType, setStayType] = useState("Homestay");
  const [area, setArea] = useState("Malvan");
  const [guests, setGuests] = useState("2");
  const [nights, setNights] = useState("2");
  const [stayBudget, setStayBudget] = useState("");
  const [amenities, setAmenities] = useState<string[]>([]);

  const [submitted, setSubmitted] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const availableAmenities = [
    "AC",
    "Wi-Fi",
    "Parking",
    "Swimming Pool",
    "Kitchen",
    "Sea View",
  ];

  // Load saved trip details when editing an existing trip.
  useEffect(() => {
    const editingId = sessionStorage.getItem("triporaEditingTripId");
    const savedPlan = sessionStorage.getItem("triporaCurrentPlan");

    if (!editingId || !savedPlan) {
      setIsEditing(false);
      return;
    }

    try {
      const trip: SavedTripData = JSON.parse(savedPlan);

      setLocation(trip.location || "");
      setDuration(trip.duration || "2 Days");
      setTravellers(trip.travellers || "2");
      setBudget(trip.budget || "");
      setInterest(trip.interest || "Beaches");

      setAdventureActivities(
        Array.isArray(trip.adventureActivities)
          ? trip.adventureActivities
          : []
      );

      setStayType(trip.stayType || "Homestay");
      setArea(trip.area || "Malvan");
      setGuests(trip.guests || "2");
      setNights(trip.nights || "2");
      setStayBudget(trip.stayBudget || "");

      setAmenities(
        Array.isArray(trip.amenities) ? trip.amenities : []
      );

      setIsEditing(true);
      setSubmitted(false);
    } catch (error) {
      console.error("Unable to load saved trip:", error);
      alert("Unable to load this saved trip. Please try again.");
    }
  }, []);

  const recommendations = destinations.filter((destination) => {
    const matchesArea =
      area === "Anywhere in Sindhudurg" ||
      destination.area === area;

    const matchesInterest =
      interest === "Everything" ||
      destination.interests.includes(interest);

    return matchesArea && matchesInterest;
  });

  function toggleAmenity(item: string) {
    setAmenities((current) =>
      current.includes(item)
        ? current.filter((amenity) => amenity !== item)
        : [...current, item]
    );
  }

  function toggleAdventure(item: string) {
    setAdventureActivities((current) =>
      current.includes(item)
        ? current.filter((activity) => activity !== item)
        : [...current, item]
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);

    setTimeout(() => {
      document.getElementById("recommendations")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  }

  async function handleGenerateItinerary() {
    const tripData = {
      location,
      duration,
      travellers,
      budget,
      interest,
      adventureActivities,
      stayType,
      area,
      guests,
      nights,
      stayBudget,
      amenities,
      destinations: recommendations,
    };

    let savedTripId: number | null = null;

    try {
      // 1. Check the logged-in user.
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;

      if (!user) {
        alert("Trip save करण्यासाठी आधी login करा.");
        return;
      }

      // 2. Convert the selected duration into a number of days.
      const durationDays =
        duration === "More than 5 Days"
          ? 6
          : Number.parseInt(duration, 10) || 1;

      const travellerCount = Number.parseInt(travellers, 10) || 1;

      // 3. Get destination IDs from the Supabase destinations table.
      const destinationNames = recommendations.map((place) => place.name);

      const { data: dbDestinations, error: destinationError } =
        await supabase
          .from("destinations")
          .select("id, name")
          .in("name", destinationNames);

      if (destinationError) throw destinationError;

      const destinationIdByName: Record<string, number> = {};
      (dbDestinations ?? []).forEach((item) => {
        destinationIdByName[item.name] = item.id;
      });

      // 4. Save the main trip row.
      const { data: savedTrip, error: tripError } = await supabase
        .from("trip")
        .insert({
          user_id: user.id,
          title: `${location} - ${area}`,
          duration_days: durationDays,
          travellers: travellerCount,
          total_budget: Number(budget) || null,
          status: "draft",
          details: tripData,
        })
        .select("id")
        .single();

      if (tripError) throw tripError;
      savedTripId = savedTrip.id;

      // 5. Save the trip preferences.
      const { error: preferenceError } = await supabase
        .from("trip_preferences")
        .insert({
          trip_id: savedTrip.id,
          interests: [interest],
          preferred_stay_type: stayType,
          preferred_area: area,
          min_budget: null,
          max_budget: Number(stayBudget) || null,
          amenities,
        });

      if (preferenceError) throw preferenceError;

      // 6. Create one trip_days row for each selected day.
      const dayRows = Array.from({ length: durationDays }, (_, index) => ({
        trip_id: savedTrip.id,
        day_number: index + 1,
        title: `Day ${index + 1}`,
      }));

      const { data: savedDays, error: daysError } = await supabase
        .from("trip_days")
        .insert(dayRows)
        .select("id, day_number");

      if (daysError) throw daysError;

      const dayIdByNumber: Record<number, number> = {};
      (savedDays ?? []).forEach((day) => {
        dayIdByNumber[day.day_number] = day.id;
      });

      // 7. Save each recommended destination as an itinerary item.
      // Destinations are distributed in order across the trip days.
      const itineraryRows = recommendations.map((place, index) => {
        const dayNumber = (index % durationDays) + 1;

        return {
          trip_day_id: dayIdByNumber[dayNumber],
          destination_id: destinationIdByName[place.name] ?? null,
          title: place.name,
          description: place.description,
          sequence_order: index + 1,
        };
      });

      if (itineraryRows.length > 0) {
        const { error: itineraryError } = await supabase
          .from("itinerary_items")
          .insert(itineraryRows);

        if (itineraryError) throw itineraryError;
      }

      // 8. Keep the saved trip ID and details for the itinerary page.
      sessionStorage.setItem("triporaTripRowId", String(savedTrip.id));
      sessionStorage.setItem("triporaCurrentPlan", JSON.stringify(tripData));

      alert("Your trip and itinerary have been saved successfully!");
      navigate("/itinerary");
    } catch (error) {
      console.error("TRIP SAVE ERROR:", error);

      // If saving a child table failed, remove the incomplete trip.
      // The foreign keys use ON DELETE CASCADE for its related rows.
      if (savedTripId !== null) {
        const { error: cleanupError } = await supabase
          .from("trip")
          .delete()
          .eq("id", savedTripId);

        if (cleanupError) {
          console.error("TRIP CLEANUP ERROR:", cleanupError);
        }
      }

      const message =
        error instanceof Error ? error.message : String(error);
      alert("Trip save failed: " + message);
    }
  }

  return (
    <main className="planner-page">
      <section className="planner-hero">
        <span className="planner-tag">YOUR JOURNEY STARTS HERE</span>

        <h1>
          {isEditing
            ? "Update your adventure."
            : "Let's plan your next adventure."}
        </h1>

        <p>
          Tell us what you love, and Tripora will help you
          discover Sindhudurg.
        </p>

        {isEditing && (
          <p className="planner-note">
            You are editing a saved trip. Update your details
            and generate your revised itinerary.
          </p>
        )}
      </section>

      <section className="planner-form-section">
        <form className="planner-form" onSubmit={handleSubmit}>
          <div className="form-heading">
            <span>01</span>
            <div>
              <h2>Your Trip Preferences</h2>
              <p>Tell us about your journey.</p>
            </div>
          </div>

          <div className="planner-field">
            <label>Where are you starting from?</label>
            <input
              type="text"
              placeholder="Enter your city or location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>

          <div className="planner-row">
            <div className="planner-field">
              <label>Trip Duration</label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              >
                <option>1 Day</option>
                <option>2 Days</option>
                <option>3 Days</option>
                <option>4 Days</option>
                <option>5 Days</option>
                <option>More than 5 Days</option>
              </select>
            </div>

            <div className="planner-field">
              <label>Travellers</label>
              <select
                value={travellers}
                onChange={(e) => setTravellers(e.target.value)}
              >
                <option value="1">1 Person</option>
                <option value="2">2 People</option>
                <option value="3">3 People</option>
                <option value="4">4 People</option>
                <option value="5">5 People</option>
                <option value="6+">6+ People</option>
              </select>
            </div>
          </div>

          <div className="planner-field">
            <label>What kind of experience do you love?</label>
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
            >
              <option>Beaches</option>
              <option>Nature & Waterfalls</option>
              <option>Adventure</option>
              <option>History & Culture</option>
              <option>Food & Local Experiences</option>
              <option>Relaxation</option>
              <option>Everything</option>
            </select>
          </div>

          <div className="planner-field adventure-selection">
            <label>Choose Your Adventure</label>

            <p className="adventure-hint">
              Select the activities you would love to experience
              during your trip. You can choose multiple activities
              or skip this section.
            </p>

            <div className="planner-adventure-grid">
              {availableAdventures.map((activity) => (
                <label
                  className={`planner-adventure-card ${
                    adventureActivities.includes(activity.name)
                      ? "selected"
                      : ""
                  }`}
                  key={activity.name}
                >
                  <input
                    type="checkbox"
                    checked={adventureActivities.includes(activity.name)}
                    onChange={() => toggleAdventure(activity.name)}
                  />

                  <span className="planner-adventure-icon">
                    {activity.icon}
                  </span>

                  <span className="planner-adventure-name">
                    {activity.name}
                  </span>

                  <span className="planner-adventure-category">
                    {activity.category}
                  </span>

                  <span className="planner-adventure-description">
                    {activity.description}
                  </span>

                  <span className="planner-adventure-check">
                    {adventureActivities.includes(activity.name)
                      ? "✓ Selected"
                      : "+ Select"}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="planner-field">
            <label>Total Trip Budget (₹)</label>
            <input
              type="number"
              min="1"
              placeholder="e.g. 10000"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              required
            />
          </div>

          <div className="planner-divider" />

          <div className="form-heading">
            <span>02</span>
            <div>
              <h2>Find Your Perfect Stay</h2>
              <p>Choose accommodation that suits you.</p>
            </div>
          </div>

          <div className="planner-field">
            <label>What type of stay do you prefer?</label>
            <select
              value={stayType}
              onChange={(e) => setStayType(e.target.value)}
            >
              <option>Homestay</option>
              <option>Hotel</option>
              <option>Resort</option>
              <option>Guest House</option>
              <option>No Preference</option>
            </select>
          </div>

          <div className="planner-field">
            <label>Preferred Area</label>
            <select
              value={area}
              onChange={(e) => setArea(e.target.value)}
            >
              <option>Kharepatan</option>
              <option>Vaibhavwadi</option>
              <option>Malvan</option>
              <option>Devgad</option>
              <option>Sawantwadi</option>
              <option>Vengurla</option>
              <option>Kudal</option>
              <option>Dodamarg</option>
              <option>Anywhere in Sindhudurg</option>
            </select>
          </div>

          <div className="planner-row">
            <div className="planner-field">
              <label>Number of Guests</label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6+">6+ Guests</option>
              </select>
            </div>

            <div className="planner-field">
              <label>Number of Nights</label>
              <select
                value={nights}
                onChange={(e) => setNights(e.target.value)}
              >
                <option value="1">1 Night</option>
                <option value="2">2 Nights</option>
                <option value="3">3 Nights</option>
                <option value="4">4 Nights</option>
                <option value="5">5 Nights</option>
                <option value="6+">6+ Nights</option>
              </select>
            </div>
          </div>

          <div className="planner-field">
            <label>Total Stay Budget (₹)</label>
            <input
              type="number"
              min="1"
              placeholder="e.g. 4000"
              value={stayBudget}
              onChange={(e) => setStayBudget(e.target.value)}
              required
            />
          </div>

          <div className="planner-field">
            <label>Which amenities would you like?</label>

            <div className="amenities-grid">
              {availableAmenities.map((item) => (
                <label className="amenity-option" key={item}>
                  <input
                    type="checkbox"
                    checked={amenities.includes(item)}
                    onChange={() => toggleAmenity(item)}
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </div>

          <button className="planner-submit" type="submit">
            {isEditing
              ? "Update Trip Preferences →"
              : "Discover My Trip →"}
          </button>

          <p className="planner-note">
            Tripora provides stay information and recommendations.
            Bookings and payments are not handled on this website.
          </p>
        </form>
      </section>

      {submitted && (
        <section
          className="recommendations-section"
          id="recommendations"
        >
          <div className="recommendations-heading">
            <span className="planner-tag">YOUR TRIPORA DISCOVERY</span>
            <h2>Places picked for you.</h2>
            <p>
              Based on your selected interest and preferred area,
              here are some places to explore.
            </p>
          </div>

          <div className="trip-summary">
            <h3>Your Trip Summary</h3>

            <div className="trip-summary-grid">
              <p><strong>Starting point:</strong> {location}</p>
              <p><strong>Duration:</strong> {duration}</p>
              <p><strong>Travellers:</strong> {travellers}</p>
              <p><strong>Interest:</strong> {interest}</p>
              <p><strong>Trip budget:</strong> ₹{budget}</p>
              <p><strong>Preferred stay:</strong> {stayType}</p>
              <p><strong>Preferred area:</strong> {area}</p>
              <p><strong>Guests:</strong> {guests}</p>
              <p><strong>Nights:</strong> {nights}</p>
              <p><strong>Stay budget:</strong> ₹{stayBudget}</p>

              <p className="summary-full">
                <strong>Selected Adventures:</strong>{" "}
                {adventureActivities.length > 0
                  ? adventureActivities.join(", ")
                  : "No adventures selected"}
              </p>

              <p className="summary-full">
                <strong>Amenities:</strong>{" "}
                {amenities.length > 0
                  ? amenities.join(", ")
                  : "No preference"}
              </p>
            </div>
          </div>

          <div className="recommendations-grid">
            {recommendations.length > 0 ? (
              recommendations.map((place) => (
                <article
                  className="recommendation-card"
                  key={place.name}
                >
                  <div className="recommendation-number">
                    {place.area}
                  </div>

                  <div className="recommendation-content">
                    <h3>{place.name}</h3>
                    <p>{place.description}</p>

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on Google Maps →
                    </a>
                  </div>
                </article>
              ))
            ) : (
              <div className="no-recommendations">
                <h3>No exact matches found.</h3>
                <p>
                  Try selecting "Everything" or "Anywhere in Sindhudurg"
                  to explore more destinations.
                </p>
              </div>
            )}
          </div>

          {recommendations.length > 0 && (
            <div className="generate-itinerary-section">
              <h3>Ready to explore?</h3>
              <p>
                Your destinations are selected. Now create a day-wise
                travel plan based on your preferences.
              </p>

              <button
                type="button"
                className="planner-submit generate-itinerary-button"
                onClick={handleGenerateItinerary}
              >
                {isEditing
                  ? "Generate Updated Itinerary →"
                  : "Generate My Itinerary →"}
              </button>
            </div>
          )}

          <p className="recommendation-disclaimer">
            These are sample destination suggestions, not live availability
            or verified travel routes. Please check local information before travelling.
          </p>
        </section>
      )}
    </main>
  );
}

export default Planner;