import "./Home.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  // sample destinations for search
  const destinations = [
    "Goa",
    "Manali",
    "Dubai",
    "Paris",
    "Maldives",
    "Kerala",
    "Bali",
    "Kashmir"
  ];

  const handleSearch = () => {
    if (search.trim() === "") return;

    // check if destination exists
    const found = destinations.find((d) =>
      d.toLowerCase().includes(search.toLowerCase())
    );

    if (found) {
      navigate("/packages");
    } else {
      alert("No packages found 😢");
    }
  };

  return (
    <div>
      {/* HERO */}
      <motion.div
        className="hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="hero-content">
          <h1>Discover Your Next Adventure 🌍</h1>
          <p>Plan, book, and experience unforgettable journeys</p>

          {/* SEARCH */}
          <div className="search-box">
            <input
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button onClick={handleSearch}>Search</button>
          </div>

          <button className="cta" onClick={() => navigate("/packages")}>
            Explore Packages
          </button>
        </div>
      </motion.div>

      {/* DESTINATIONS */}
      <div className="section">
        <h2>Trending Destinations</h2>

        <div className="dest-grid">
          {[
            {
              name: "Goa",
              img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
            },
            {
              name: "Manali",
              img: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?auto=format&fit=crop&w=800&q=80"
            },
            {
              name: "Dubai",
              img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80"
            },
            {
              name: "Paris",
              img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80"
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              className="dest-card"
              whileHover={{ scale: 1.08 }}
            >
              <img src={item.img} alt={item.name} />
              <div className="overlay">{item.name}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <div className="section light">
        <h2>Why Travel With Us</h2>

        <div className="features">
          <div className="feature">🌍 100+ Destinations</div>
          <div className="feature">💰 Best Price Guarantee</div>
          <div className="feature">⭐ 5 Star Experience</div>
          <div className="feature">📞 24/7 Support</div>
        </div>
      </div>

      {/* CTA */}
      <div className="cta-section">
        <h2>Ready to Explore the World? ✈️</h2>
        <button onClick={() => navigate("/packages")}>
          Book Your Trip Now
        </button>
      </div>
    </div>
  );
}

export default Home;