import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { jsPDF } from "jspdf";
import { supabase } from "../../lib/supabase";
import "./Itinerary.css";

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

type SavedTrip = {
  id: string;
  savedAt: string;
  trip: TripData;
};

type Activity = {
  time: string;
  place: string;
  description: string;
  map: string;
};

type ItineraryDay = {
  day: string;
  title: string;
  subtitle: string;
  activities: Activity[];
};

type BudgetCosts = {
  accommodation: number;
  food: number;
  transport: number;
  activities: number;
  extra: number;
};

/* ================================
   BUDGET CALCULATOR
================================ */

function BudgetCalculator({ tripData }: { tripData: TripData }) {
  const [costs, setCosts] = useState<BudgetCosts>({
    accommodation: 0,
    food: 0,
    transport: 0,
    activities: 0,
    extra: 0,
  });

  const [isLoaded, setIsLoaded] = useState(false);

  const storageKey = `triporaBudget-${encodeURIComponent(
    `${tripData.location}-${tripData.area}-${tripData.duration}-${tripData.travellers}`
  )}`;

  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey);

      if (stored) {
        const parsed = JSON.parse(stored);

        setCosts({
          accommodation: Number(parsed.accommodation) || 0,
          food: Number(parsed.food) || 0,
          transport: Number(parsed.transport) || 0,
          activities: Number(parsed.activities) || 0,
          extra: Number(parsed.extra) || 0,
        });
      } else {
        setCosts({
          accommodation: 0,
          food: 0,
          transport: 0,
          activities: 0,
          extra: 0,
        });
      }
    } catch (error) {
      console.error("Unable to load budget:", error);
    }

    setIsLoaded(true);
  }, [storageKey]);

  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem(storageKey, JSON.stringify(costs));
  }, [costs, storageKey, isLoaded]);

  function updateCost(field: keyof BudgetCosts, value: string) {
    setCosts((previous) => ({
      ...previous,
      [field]: Math.max(0, Number(value) || 0),
    }));
  }

  const totalCost = Object.values(costs).reduce(
    (total, amount) => total + amount,
    0
  );

  const travellerCount = Math.max(
    1,
    Number.parseInt(tripData.travellers, 10) || 1
  );

  const perPersonCost = totalCost / travellerCount;

  const plannedBudget =
    Number(String(tripData.budget).replace(/[^\d.]/g, "")) || 0;

  const remainingBudget = plannedBudget - totalCost;

  const expenseFields: {
    key: keyof BudgetCosts;
    label: string;
    description: string;
  }[] = [
    {
      key: "accommodation",
      label: "Accommodation",
      description: "Hotels, resorts or homestays",
    },
    {
      key: "food",
      label: "Food & Dining",
      description: "Meals, snacks and refreshments",
    },
    {
      key: "transport",
      label: "Transportation",
      description: "Fuel, buses, trains or local travel",
    },
    {
      key: "activities",
      label: "Activities",
      description: "Entry tickets and experiences",
    },
    {
      key: "extra",
      label: "Extra Expenses",
      description: "Shopping and unexpected expenses",
    },
  ];

  return (
    <section className="budget-calculator">
      <div className="budget-heading">
        <span>SMART TRAVEL PLANNING</span>
        <h2>Trip Budget Calculator</h2>
        <p>
          Plan your expenses and understand how much your
          adventure may cost.
        </p>
      </div>

      <div className="budget-summary">
        <div className="budget-total">
          <span>Total Estimated Expense</span>
          <h3>₹{totalCost.toLocaleString("en-IN")}</h3>
        </div>

        <div className="budget-person">
          <span>Expense Per Person</span>
          <h3>
            ₹{Math.round(perPersonCost).toLocaleString("en-IN")}
          </h3>
        </div>
      </div>

      <div className="budget-fields">
        {expenseFields.map((field) => (
          <div className="budget-field" key={field.key}>
            <div>
              <label htmlFor={`budget-${field.key}`}>
                {field.label}
              </label>
              <p>{field.description}</p>
            </div>

            <div className="budget-input-wrapper">
              <span>₹</span>
              <input
                id={`budget-${field.key}`}
                type="number"
                min="0"
                value={costs[field.key]}
                onChange={(event) =>
                  updateCost(field.key, event.target.value)
                }
                placeholder="0"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="budget-comparison">
        <div className="budget-comparison-row">
          <span>Your Planned Budget</span>
          <strong>
            ₹{plannedBudget.toLocaleString("en-IN")}
          </strong>
        </div>

        <div className="budget-comparison-row">
          <span>Estimated Expenses</span>
          <strong>
            ₹{totalCost.toLocaleString("en-IN")}
          </strong>
        </div>

        <div className="budget-result">
          {plannedBudget === 0 ? (
            <p>
              Add a planned budget in your trip preferences to
              compare expenses.
            </p>
          ) : remainingBudget >= 0 ? (
            <p className="budget-under">
              ✓ You are within budget! ₹
              {remainingBudget.toLocaleString("en-IN")} remaining.
            </p>
          ) : (
            <p className="budget-over">
              ⚠ You are ₹
              {Math.abs(remainingBudget).toLocaleString("en-IN")}{" "}
              over your planned budget.
            </p>
          )}
        </div>
      </div>

      <p className="budget-note">
        Your expenses are automatically saved in this browser.
        These are your estimates, not live travel prices.
      </p>
    </section>
  );
}

/* ================================
   MAIN ITINERARY PAGE
================================ */

function Itinerary() {
  const [tripData, setTripData] = useState<TripData | null>(null);
  const [activeDay, setActiveDay] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadMessage, setDownloadMessage] = useState("");

  /* LOAD CURRENT TRIP AND EDIT MODE */

  useEffect(() => {
    try {
      const savedPlan = sessionStorage.getItem("triporaCurrentPlan");
      const editingId = sessionStorage.getItem("triporaEditingTripId");

      if (savedPlan) {
        const parsedPlan = JSON.parse(savedPlan) as TripData;

        if (
          parsedPlan &&
          Array.isArray(parsedPlan.destinations) &&
          parsedPlan.destinations.length > 0
        ) {
          setTripData(parsedPlan);

          if (editingId) {
            setIsEditing(true);
            setIsSaved(false);
          } else {
            const storedTrips = localStorage.getItem("triporaSavedTrips");

            const savedTrips: SavedTrip[] = storedTrips
              ? JSON.parse(storedTrips)
              : [];

            const alreadySaved = savedTrips.some(
              (item) =>
                JSON.stringify(item.trip) === JSON.stringify(parsedPlan)
            );

            setIsSaved(alreadySaved);
            setIsEditing(false);
          }
        }
      }
    } catch (error) {
      console.error("Unable to load trip:", error);
    }
  }, []);

  /* SAVE OR UPDATE TRIP (Supabase `trip` table + localStorage My Trips) */

  async function handleSaveTrip() {
    if (!tripData) return;

    setSaveMessage("");

    // 1. Supabase: trip table मध्ये update किंवा insert
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setSaveMessage("Trip save करण्यासाठी आधी login करा.");
        return;
      }

      const tripRowId = sessionStorage.getItem("triporaTripRowId");

      const tripRow = {
  title: `${tripData.location} - ${tripData.area}`,
  duration_days: Number.parseInt(tripData.duration, 10) || 1,
  travellers: Number.parseInt(tripData.travellers, 10) || 1,
  total_budget: Number(tripData.budget) || null,
  details: tripData,
  updated_at: new Date().toISOString(),
};

      if (tripRowId) {
        const { error } = await supabase
          .from("trip")
          .update(tripRow)
          .eq("id", tripRowId);

        if (error) {
          console.error("TRIP UPDATE ERROR:", error);
          setSaveMessage("Supabase update failed: " + error.message);
          return;
        }
      } else {
        const { data: inserted, error } = await supabase
          .from("trip")
          .insert({
            ...tripRow,
            user_id: user.id,
            status: "draft",
          })
          .select()
          .single();

        if (error) {
          console.error("TRIP INSERT ERROR:", error);
          setSaveMessage("Supabase save failed: " + error.message);
          return;
        }

        sessionStorage.setItem("triporaTripRowId", String(inserted.id));
      }
    } catch (error) {
      console.error("SUPABASE SAVE EXCEPTION:", error);
      setSaveMessage("Unable to save to database. Please try again.");
      return;
    }

    // 2. localStorage: My Trips साठी (जुना flow तसाच)
    try {
      const storedTrips = localStorage.getItem("triporaSavedTrips");

      const savedTrips: SavedTrip[] = storedTrips
        ? JSON.parse(storedTrips)
        : [];

      const editingId = sessionStorage.getItem("triporaEditingTripId");

      if (editingId) {
        const existingIndex = savedTrips.findIndex(
          (item) => item.id === editingId
        );

        if (existingIndex !== -1) {
          const updatedTrips = [...savedTrips];

          updatedTrips[existingIndex] = {
            ...updatedTrips[existingIndex],
            savedAt: new Date().toISOString(),
            trip: tripData,
          };

          localStorage.setItem(
            "triporaSavedTrips",
            JSON.stringify(updatedTrips)
          );

          sessionStorage.removeItem("triporaEditingTripId");

          setIsEditing(false);
          setIsSaved(true);
          setSaveMessage(
            "Your saved trip has been updated successfully!"
          );

          return;
        }
      }

      const alreadySaved = savedTrips.some(
        (item) =>
          JSON.stringify(item.trip) === JSON.stringify(tripData)
      );

      if (alreadySaved) {
        sessionStorage.removeItem("triporaEditingTripId");

        setIsEditing(false);
        setIsSaved(true);
        setSaveMessage("This trip is already saved in My Trips.");

        return;
      }

      const newTrip: SavedTrip = {
        id: `${Date.now()}`,
        savedAt: new Date().toISOString(),
        trip: tripData,
      };

      localStorage.setItem(
        "triporaSavedTrips",
        JSON.stringify([...savedTrips, newTrip])
      );

      sessionStorage.removeItem("triporaEditingTripId");

      setIsEditing(false);
      setIsSaved(true);
      setSaveMessage("Your trip has been saved successfully!");
    } catch (error) {
      console.error("Unable to save trip:", error);
      setSaveMessage("Unable to save your trip. Please try again.");
    }
  }

  if (!tripData) {
    return (
      <main className="itinerary-page">
        <section className="itinerary-hero">
          <span>YOUR TRAVEL STORY</span>
          <h1>
            Your Journey,
            <br />
            <em>Starts Here.</em>
          </h1>
          <p>First create your travel plan using Plan My Trip.</p>
        </section>

        <section className="itinerary-container">
          <div className="no-itinerary">
            <h2>No trip plan found.</h2>
            <p>
              Please enter your preferences and generate an itinerary.
            </p>
            <Link to="/plan" className="edit-trip-link">
              Start Planning →
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const durationNumber = Number.parseInt(tripData.duration, 10);

  const totalDays = Number.isNaN(durationNumber)
    ? 6
    : Math.min(Math.max(durationNumber, 1), 10);

  const timeSlots = ["Morning", "Afternoon", "Evening"];

  const dayTitles = [
    "Begin Your Adventure",
    "Explore More of Sindhudurg",
    "Discover Local Culture",
    "Enjoy Nature and Beauty",
    "Make More Memories",
    "Experience the Konkan",
    "Your Next Adventure",
    "Explore at Your Own Pace",
    "Discover Hidden Places",
    "A Beautiful Journey",
  ];

  const itineraryDays: ItineraryDay[] = Array.from(
    { length: totalDays },
    (_, dayIndex) => {
      const activities: Activity[] = [];

      for (let slotIndex = 0; slotIndex < 3; slotIndex++) {
        const destinationIndex =
          (dayIndex * 3 + slotIndex) % tripData.destinations.length;

        const destination = tripData.destinations[destinationIndex];

        activities.push({
          time: timeSlots[slotIndex],
          place: destination.name,
          description: destination.description,
          map: destination.mapQuery,
        });
      }

      return {
        day: `Day ${String(dayIndex + 1).padStart(2, "0")}`,
        title: dayTitles[dayIndex] || "Continue Your Sindhudurg Journey",
        subtitle: `Discover ${tripData.area} and enjoy your ${tripData.interest.toLowerCase()} experience.`,
        activities,
      };
    }
  );

  const selectedDay = itineraryDays[activeDay];

  /* ================================
     DOWNLOAD PDF
  ================================ */

  function handleDownloadPDF() {
    try {
      setIsDownloading(true);
      setDownloadMessage("");

      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 18;
      const contentWidth = pageWidth - margin * 2;

      let y = 20;

      function checkPageSpace(requiredHeight: number) {
        if (y + requiredHeight > pageHeight - 18) {
          pdf.addPage();
          y = 20;
        }
      }

      function addText(
        text: string,
        fontSize: number,
        bold = false,
        color = [48, 58, 53],
        gap = 4
      ) {
        pdf.setFont("helvetica", bold ? "bold" : "normal");
        pdf.setFontSize(fontSize);
        pdf.setTextColor(color[0], color[1], color[2]);

        const lines = pdf.splitTextToSize(text, contentWidth);
        const lineHeight = fontSize * 0.45;
        const requiredHeight = lines.length * lineHeight + gap;

        checkPageSpace(requiredHeight);
        pdf.text(lines, margin, y);
        y += requiredHeight;
      }

      function addDivider() {
        checkPageSpace(8);
        pdf.setDrawColor(220, 225, 219);
        pdf.line(margin, y, pageWidth - margin, y);
        y += 8;
      }

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(27);
      pdf.setTextColor(24, 60, 50);
      pdf.text("TRIPORA.", margin, y);
      y += 9;

      addText("DISCOVER. PLAN. EXPLORE.", 9, true, [197, 164, 109], 8);
      addDivider();

      addText("YOUR TRAVEL STORY", 10, true, [197, 164, 109], 5);
      addText(
        "Your Journey, Beautifully Planned.",
        21,
        true,
        [24, 60, 50],
        6
      );

      addText(
        "Your personal travel itinerary, prepared with Tripora.",
        10,
        false,
        [100, 110, 103],
        10
      );

      addText("YOUR TRIP DETAILS", 14, true, [24, 60, 50], 7);

      const details = [
        `Starting Point: ${tripData.location}`,
        `Destination Area: ${tripData.area}`,
        `Trip Duration: ${tripData.duration}`,
        `Travellers: ${tripData.travellers}`,
        `Interest: ${tripData.interest}`,
        `Total Budget: Rs. ${tripData.budget}`,
        `Stay Preference: ${tripData.stayType}`,
        `Stay Budget: Rs. ${tripData.stayBudget}`,
        `Guests: ${tripData.guests}`,
        `Nights: ${tripData.nights}`,
      ];

      details.forEach((detail) => {
        addText(detail, 10, false, [48, 58, 53], 2);
      });

      if (tripData.amenities?.length > 0) {
        addText(
          `Preferred Amenities: ${tripData.amenities.join(", ")}`,
          10,
          false,
          [48, 58, 53],
          3
        );
      }

      addDivider();
      addText("YOUR DAY-WISE ITINERARY", 15, true, [24, 60, 50], 8);

      itineraryDays.forEach((day) => {
        checkPageSpace(25);

        addText(day.day, 11, true, [197, 164, 109], 3);
        addText(day.title, 15, true, [24, 60, 50], 3);
        addText(day.subtitle, 9, false, [100, 110, 103], 6);

        day.activities.forEach((activity) => {
          addText(
            `${activity.time}: ${activity.place}`,
            11,
            true,
            [48, 58, 53],
            3
          );

          addText(
            activity.description,
            9,
            false,
            [100, 110, 103],
            3
          );

          addText(
            `Map Search: ${activity.map}`,
            8,
            false,
            [24, 100, 80],
            6
          );
        });

        addDivider();
      });

      addText("TRAVEL TIP", 12, true, [24, 60, 50], 4);

      addText(
        "Keep flexible time in your schedule. Travel times, local conditions and opening hours can change.",
        9,
        false,
        [100, 110, 103],
        10
      );

      addDivider();
      addText("Thank you for planning with Tripora!", 12, true, [24, 60, 50], 4);
      addText("Discover. Plan. Explore.", 9, false, [197, 164, 109], 5);

      const safeArea =
        tripData.area.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") ||
        "Trip";

      pdf.save(`Tripora-${safeArea}-Itinerary.pdf`);

      setDownloadMessage("Your complete itinerary PDF is ready!");
    } catch (error) {
      console.error("Unable to create PDF:", error);
      setDownloadMessage("PDF download failed. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  }

  /* ================================
     PAGE UI
  ================================ */

  return (
    <main className="itinerary-page">
      <section className="itinerary-hero">
        <span>YOUR TRAVEL STORY</span>
        <h1>
          Your Journey,
          <br />
          <em>Beautifully Planned.</em>
        </h1>
        <p>
          Your Tripora journey is ready. Explore your destinations
          one day at a time.
        </p>
      </section>

      <section className="itinerary-container">
        <div className="itinerary-heading">
          <div>
            <span className="itinerary-label">YOUR TRAVEL PLAN</span>
            <h2>Trip Itinerary</h2>
            <p>
              {tripData.area} · {tripData.duration} ·{" "}
              {tripData.travellers} travellers
            </p>
          </div>

          <div className="itinerary-actions">
            <Link to="/plan" className="edit-trip-link">
              Edit Trip Preferences
            </Link>

            <button
              type="button"
              className="download-pdf-button"
              onClick={handleDownloadPDF}
              disabled={isDownloading}
            >
              {isDownloading ? "Preparing PDF..." : "↓ Download PDF"}
            </button>
          </div>

          {downloadMessage && (
            <p className="download-pdf-message" role="status">
              {downloadMessage}
            </p>
          )}
        </div>

        <div className="trip-details-card">
          <h3>Your Trip Details</h3>

          <div className="trip-details-grid">
            <p>
              <strong>Starting Point</strong>
              <span>{tripData.location}</span>
            </p>

            <p>
              <strong>Destination Area</strong>
              <span>{tripData.area}</span>
            </p>

            <p>
              <strong>Trip Duration</strong>
              <span>{tripData.duration}</span>
            </p>

            <p>
              <strong>Travellers</strong>
              <span>{tripData.travellers}</span>
            </p>

            <p>
              <strong>Interest</strong>
              <span>{tripData.interest}</span>
            </p>

            <p>
              <strong>Total Budget</strong>
              <span>₹{tripData.budget}</span>
            </p>

            <p>
              <strong>Stay Preference</strong>
              <span>{tripData.stayType}</span>
            </p>

            <p>
              <strong>Stay Budget</strong>
              <span>₹{tripData.stayBudget}</span>
            </p>
          </div>
        </div>

        <div className="save-trip-panel">
          <div>
            <h3>
              {isEditing ? "Update your travel plan" : "Love this travel plan?"}
            </h3>
            <p>
              {isEditing
                ? "Save your changes to update the existing trip in My Trips."
                : "Save it to your personal Tripora collection."}
            </p>
          </div>

          <button
            type="button"
            onClick={handleSaveTrip}
            disabled={isSaved}
            className={isSaved ? "trip-saved-button" : "save-trip-button"}
          >
            {isEditing
              ? "Update Saved Trip"
              : isSaved
                ? "✓ Trip Saved"
                : "♡ Save This Trip"}
          </button>

          {saveMessage && (
            <p className="save-trip-message" role="status">
              {saveMessage}
            </p>
          )}
        </div>

        <div className="itinerary-day-tabs">
          {itineraryDays.map((day, index) => (
            <button
              key={day.day}
              className={activeDay === index ? "active" : ""}
              onClick={() => setActiveDay(index)}
            >
              {day.day}
            </button>
          ))}
        </div>

        <section className="itinerary-day-content">
          <div className="day-intro">
            <span>{selectedDay.day}</span>
            <h3>{selectedDay.title}</h3>
            <p>{selectedDay.subtitle}</p>
          </div>

          <div className="timeline">
            {selectedDay.activities.map((activity, index) => (
              <article
                className="timeline-item"
                key={`${activity.place}-${index}`}
              >
                <div className="timeline-marker">{index + 1}</div>

                <div className="timeline-card">
                  <span className="activity-time">{activity.time}</span>
                  <h4>{activity.place}</h4>
                  <p>{activity.description}</p>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activity.map)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on Google Maps →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <BudgetCalculator tripData={tripData} />

        <div className="itinerary-tip">
          <h3>Travel Tip</h3>
          <p>
            Keep flexible time in your schedule. Travel times,
            local conditions and opening hours can change.
          </p>
        </div>

        <div className="itinerary-bottom">
          <Link to="/explore">Explore More Places</Link>
          <Link to="/my-trips">Go to My Trips →</Link>
        </div>
      </section>
    </main>
  );
}

export default Itinerary;