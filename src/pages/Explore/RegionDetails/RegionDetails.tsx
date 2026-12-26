
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./RegionDetails.css";

type Place = {
  name: string;
  description: string;
  image: string;
  mapQuery: string;
};

type FavoritePlace = {
  id: number;
  name: string;
  area: string;
  type: string;
  description: string;
  image: string;
};

type Region = {
  name: string;
  tagline: string;
  description: string;
  heroImage: string;
  experiences: string[];
  highlights: string[];
  places: Place[];
  bestTime: string;
};

const regionData: Record<string, Region> = {
  kharepatan: {
    name: "Kharepatan",
    tagline: "Discover the charm of rural Konkan.",
    description:
      "Explore peaceful countryside, local culture and traditional lifestyle of Kharepatan. Enjoy an authentic experience of the beautiful Konkan region.",
    heroImage: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    experiences: [
      "Explore village life",
      "Enjoy local Konkani food",
      "Discover countryside landscapes",
    ],
    highlights: [
      "Local markets and culture",
      "Scenic countryside",
      "Traditional Konkani experiences",
    ],
    places: [
      {
        name: "Kharepatan Village",
        description:
          "Experience the peaceful atmosphere and traditional lifestyle of the Konkan countryside.",
        image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742",
        mapQuery: "Kharepatan Sindhudurg Maharashtra",
      },
      {
        name: "Kharepatan Fort",
        description:
          "Explore the historic surroundings and heritage of the Kharepatan area.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
        mapQuery: "Kharepatan Fort Maharashtra",
      },
      {
        name: "Konkan Countryside",
        description:
          "Enjoy green landscapes, quiet roads and beautiful natural surroundings.",
        image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8",
        mapQuery: "Kharepatan Konkan countryside Maharashtra",
      },
    ],
    bestTime: "October to March",
  },

  vaibhavwadi: {
    name: "Vaibhavwadi",
    tagline: "Find peace in nature's green paradise.",
    description:
      "Vaibhavwadi offers a peaceful escape surrounded by greenery, hills and beautiful countryside.",
    heroImage: "https://images.unsplash.com/photo-1448375240586-882707db888b",
    experiences: [
      "Enjoy nature walks",
      "Explore green landscapes",
      "Experience village culture",
    ],
    highlights: [
      "Green countryside",
      "Peaceful village surroundings",
      "Nature experiences",
    ],
    places: [
      {
        name: "Vaibhavwadi",
        description:
          "Discover the peaceful town and its beautiful natural surroundings.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
        mapQuery: "Vaibhavwadi Sindhudurg Maharashtra",
      },
      {
        name: "Nadhavade",
        description:
          "Explore the rural landscapes and greenery around this village.",
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b",
        mapQuery: "Nadhavade Vaibhavwadi Maharashtra",
      },
      {
        name: "Konkan Green Trails",
        description:
          "Enjoy scenic countryside views and relaxing nature experiences.",
        image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8",
        mapQuery: "Vaibhavwadi countryside Sindhudurg",
      },
    ],
    bestTime: "October to February",
  },

  malvan: {
    name: "Malvan",
    tagline: "Where the sea meets unforgettable adventures.",
    description:
      "Malvan is known for its beautiful coastline, rich maritime heritage, beaches and delicious Malvani seafood.",
    heroImage: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
    experiences: [
      "Enjoy beach activities",
      "Explore coastal heritage",
      "Try local Malvani cuisine",
    ],
    highlights: [
      "Sindhudurg Fort",
      "Tarkarli Beach",
      "Devbag Beach",
    ],
    places: [
      {
        name: "Sindhudurg Fort",
        description:
          "Discover the historic sea fort built by Chhatrapati Shivaji Maharaj.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
        mapQuery: "Sindhudurg Fort Malvan Maharashtra",
      },
      {
        name: "Tarkarli Beach",
        description:
          "Enjoy clear coastal waters, beautiful beaches and water activities.",
        image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
        mapQuery: "Tarkarli Beach Malvan Maharashtra",
      },
      {
        name: "Devbag Beach",
        description:
          "Experience peaceful coastal views and beautiful beach surroundings.",
        image: "https://images.unsplash.com/photo-1519046904884-53103b34b206",
        mapQuery: "Devbag Beach Malvan Maharashtra",
      },
    ],
    bestTime: "October to March",
  },

  devgad: {
    name: "Devgad",
    tagline: "Discover coastal beauty and the taste of Alphonso.",
    description:
      "Devgad is loved for its scenic coastline, historic places and famous Alphonso mangoes.",
    heroImage: "https://images.unsplash.com/photo-1519046904884-53103b34b206",
    experiences: [
      "Explore coastal locations",
      "Enjoy local seafood",
      "Discover Alphonso mango culture",
    ],
    highlights: [
      "Devgad Fort",
      "Kunkeshwar Temple",
      "Devgad coastline",
    ],
    places: [
      {
        name: "Devgad Fort",
        description:
          "Explore the historic fort and enjoy views of the Arabian Sea.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
        mapQuery: "Devgad Fort Sindhudurg Maharashtra",
      },
      {
        name: "Kunkeshwar Temple",
        description:
          "Visit the famous Shiva temple located close to the beautiful coastline.",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada",
        mapQuery: "Kunkeshwar Temple Devgad Maharashtra",
      },
      {
        name: "Devgad Beach",
        description:
          "Enjoy relaxing coastal scenery and beautiful sea views.",
        image: "https://images.unsplash.com/photo-1519046904884-53103b34b206",
        mapQuery: "Devgad Beach Maharashtra",
      },
    ],
    bestTime: "October to March",
  },

  sawantwadi: {
    name: "Sawantwadi",
    tagline: "A beautiful blend of art, culture and heritage.",
    description:
      "Sawantwadi is known for traditional craftsmanship, cultural heritage and peaceful surroundings.",
    heroImage: "https://images.unsplash.com/photo-1518005020951-eccb494ad742",
    experiences: [
      "Explore traditional crafts",
      "Discover local heritage",
      "Shop for handmade souvenirs",
    ],
    highlights: [
      "Sawantwadi Palace",
      "Moti Talao",
      "Traditional wooden toys",
    ],
    places: [
      {
        name: "Sawantwadi Palace",
        description:
          "Discover the heritage and royal history of Sawantwadi.",
        image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742",
        mapQuery: "Sawantwadi Palace Maharashtra",
      },
      {
        name: "Moti Talao",
        description:
          "Enjoy a peaceful visit around the well-known lake.",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
        mapQuery: "Moti Talao Sawantwadi Maharashtra",
      },
      {
        name: "Sawantwadi Wooden Toys",
        description:
          "Explore the famous local wooden toy-making craft and handicrafts.",
        image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b",
        mapQuery: "Sawantwadi wooden toys Maharashtra",
      },
    ],
    bestTime: "October to March",
  },

  vengurla: {
    name: "Vengurla",
    tagline: "Escape into peaceful beaches and coastal beauty.",
    description:
      "Vengurla is a beautiful coastal region with peaceful beaches, greenery and a relaxed atmosphere.",
    heroImage: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda",
    experiences: [
      "Relax by the beach",
      "Enjoy coastal scenery",
      "Taste fresh local seafood",
    ],
    highlights: [
      "Sagareshwar Beach",
      "Vengurla coastline",
      "Local fishing culture",
    ],
    places: [
      {
        name: "Sagareshwar Beach",
        description:
          "Enjoy a peaceful beach surrounded by beautiful coastal scenery.",
        image: "https://images.unsplash.com/photo-1519046904884-53103b34b206",
        mapQuery: "Sagareshwar Beach Vengurla Maharashtra",
      },
      {
        name: "Vengurla Beach",
        description:
          "Explore the coastal beauty and relaxing atmosphere of Vengurla.",
        image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
        mapQuery: "Vengurla Beach Maharashtra",
      },
      {
        name: "Vengurla Lighthouse",
        description:
          "Discover the coastal views around the Vengurla lighthouse.",
        image: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda",
        mapQuery: "Vengurla Lighthouse Maharashtra",
      },
    ],
    bestTime: "October to March",
  },

  kudal: {
    name: "Kudal",
    tagline: "Experience the heart of authentic Konkan life.",
    description:
      "Kudal offers a glimpse of everyday Konkan life through local markets, food, culture and countryside.",
    heroImage: "https://images.unsplash.com/photo-1488459716781-31db52582fe9",
    experiences: [
      "Explore local markets",
      "Taste authentic Konkani food",
      "Discover nearby countryside",
    ],
    highlights: [
      "Local markets",
      "Traditional food",
      "Village experiences",
    ],
    places: [
      {
        name: "Kudal Town",
        description:
          "Explore the town and discover its local culture and everyday life.",
        image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9",
        mapQuery: "Kudal Sindhudurg Maharashtra",
      },
      {
        name: "Kudal Local Market",
        description:
          "Discover local shopping areas, regional products and traditional flavours.",
        image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9",
        mapQuery: "Kudal Market Sindhudurg Maharashtra",
      },
      {
        name: "Kudal Countryside",
        description:
          "Enjoy the peaceful rural surroundings and greenery.",
        image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8",
        mapQuery: "Kudal countryside Sindhudurg Maharashtra",
      },
    ],
    bestTime: "October to March",
  },

  dodamarg: {
    name: "Dodamarg",
    tagline: "Discover the greener side of Sindhudurg.",
    description:
      "Dodamarg is known for its lush green surroundings, hills and natural landscapes.",
    heroImage: "https://images.unsplash.com/photo-1448375240586-882707db888b",
    experiences: [
      "Enjoy nature photography",
      "Explore green landscapes",
      "Experience peaceful surroundings",
    ],
    highlights: [
      "Tilari region",
      "Green countryside",
      "Nature and village experiences",
    ],
    places: [
      {
        name: "Tilari Region",
        description:
          "Discover the scenic natural surroundings of the Tilari area.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
        mapQuery: "Tilari Dodamarg Sindhudurg Maharashtra",
      },
      {
        name: "Tilari Dam",
        description:
          "Explore the scenic surroundings of the Tilari dam area.",
        image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
        mapQuery: "Tilari Dam Dodamarg Maharashtra",
      },
      {
        name: "Dodamarg Countryside",
        description:
          "Experience the lush greenery and peaceful countryside.",
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b",
        mapQuery: "Dodamarg Sindhudurg Maharashtra",
      },
    ],
    bestTime: "October to February",
  },
};

function getFavoriteId(name: string, area: string) {
  const text = `${area}-${name}`.toLowerCase();
  let hash = 0;

  for (let i = 0; i < text.length; i++) {
    hash = (hash * 31 + text.charCodeAt(i)) | 0;
  }

  return Math.abs(hash);
}

function RegionDetails() {
  const { regionName } = useParams();

  const region = regionName
    ? regionData[regionName.toLowerCase()]
    : undefined;

  const [favorites, setFavorites] = useState<FavoritePlace[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("triporaFavorites");
      const parsed = saved ? JSON.parse(saved) : [];

      setFavorites(Array.isArray(parsed) ? parsed : []);
    } catch (error) {
      console.error("Unable to load favorites:", error);
      setFavorites([]);
    }
  }, []);

  function isFavorite(place: Place) {
    if (!region) return false;

    const id = getFavoriteId(place.name, region.name);

    return favorites.some((item) => item.id === id);
  }

  function toggleFavorite(place: Place) {
    if (!region) return;

    const id = getFavoriteId(place.name, region.name);
    const alreadyFavorite = favorites.some((item) => item.id === id);

    const updatedFavorites = alreadyFavorite
      ? favorites.filter((item) => item.id !== id)
      : [
          ...favorites,
          {
            id,
            name: place.name,
            area: region.name,
            type: "Destination",
            description: place.description,
            image: place.image,
          },
        ];

    try {
      localStorage.setItem(
        "triporaFavorites",
        JSON.stringify(updatedFavorites)
      );

      setFavorites(updatedFavorites);
    } catch (error) {
      console.error("Unable to update favorites:", error);
      alert("Unable to update favorites. Please try again.");
    }
  }

  if (!region) {
    return (
      <main className="region-not-found">
        <h1>Region Not Found</h1>
        <p>Sorry, we could not find this region.</p>
        <Link to="/explore">Back to Explore</Link>
      </main>
    );
  }

  return (
    <main className="region-details-page">
      {/* HERO */}
      <section
        className="region-details-hero"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 30, 24, 0.45), rgba(10, 30, 24, 0.65)), url("${region.heroImage}")`,
        }}
      >
        <div className="region-details-content">
          <p className="region-eyebrow">EXPLORE SINDHUDURG</p>
          <h1>{region.name}</h1>
          <p className="region-tagline">{region.tagline}</p>

          <Link to="/plan" className="region-plan-button">
            Plan a Trip Here →
          </Link>
        </div>
      </section>

      {/* ABOUT */}
      <section className="region-about">
        <div className="region-about-heading">
          <p className="region-section-label">GET TO KNOW THE REGION</p>
          <h2>Discover {region.name}</h2>
        </div>

        <p className="region-description">{region.description}</p>
      </section>

      {/* HIGHLIGHTS */}
      <section className="region-highlights">
        <div className="region-section-heading">
          <p className="region-section-label">WHAT MAKES IT SPECIAL</p>
          <h2>Explore the Highlights</h2>
        </div>

        <div className="region-highlight-grid">
          {region.highlights.map((item, index) => (
            <article className="region-highlight-card" key={item}>
              <span>0{index + 1}</span>
              <h3>{item}</h3>
            </article>
          ))}
        </div>
      </section>

      {/* POPULAR PLACES */}
      <section className="region-places">
        <div className="region-section-heading">
          <p className="region-section-label">PLACES YOU SHOULD NOT MISS</p>
          <h2>Explore Popular Places</h2>
          <p>Discover beautiful places and plan your next adventure.</p>
        </div>

        <div className="region-places-grid">
          {region.places.map((place, index) => (
            <article className="region-place-card" key={place.name}>
              <img
                src={place.image}
                alt={place.name}
                loading="lazy"
              />

              <div className="region-place-info">
                <button
                  type="button"
                  className={`region-favorite-btn ${
                    isFavorite(place) ? "is-favorite" : ""
                  }`}
                  onClick={() => toggleFavorite(place)}
                  aria-label={
                    isFavorite(place)
                      ? `Remove ${place.name} from favorites`
                      : `Add ${place.name} to favorites`
                  }
                  title={
                    isFavorite(place)
                      ? "Remove from Favorites"
                      : "Add to Favorites"
                  }
                >
                  <span className="region-favorite-heart">
                    {isFavorite(place) ? "♥" : "♡"}
                  </span>
                  {isFavorite(place) ? "Saved" : "Add to Favorites"}
                </button>

                <span>0{index + 1}</span>
                <h3>{place.name}</h3>
                <p>{place.description}</p>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="region-map-link"
                >
                  View on Google Maps →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EXPERIENCES */}
      <section className="region-experiences">
        <div className="region-section-heading">
          <p className="region-section-label">MAKE YOUR JOURNEY SPECIAL</p>
          <h2>Things to Experience</h2>
        </div>

        <div className="region-experience-list">
          {region.experiences.map((experience) => (
            <div className="region-experience-item" key={experience}>
              <span>✦</span>
              <p>{experience}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BEST TIME */}
      <section className="region-best-time">
        <p className="region-section-label">PLAN YOUR VISIT</p>
        <h2>Best Time to Visit</h2>
        <p>{region.bestTime}</p>
        <span>
          Weather and local conditions can vary. Check before travelling.
        </span>
      </section>

      {/* CTA */}
      <section className="region-details-cta">
        <p>YOUR NEXT ADVENTURE IS WAITING</p>
        <h2>Ready to explore {region.name}?</h2>

        <Link to="/plan">Create My Trip →</Link>

        <Link to="/explore" className="region-back-link">
          Explore Other Regions
        </Link>
      </section>
    </main>
  );
}

export default RegionDetails;
