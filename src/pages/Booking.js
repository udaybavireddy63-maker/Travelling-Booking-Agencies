import "./Booking.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();

  // 🔐 PROTECT BOOKING PAGE
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn !== "true") {
      alert("🔐 Please login to continue booking");
      navigate("/login");
    }
  }, [navigate]);

  // ✅ fallback if user opens /booking directly
  const pkg = location.state || {
    name: "Goa Beach Escape",
    price: 5000,
    days: 3,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
  };

  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    people: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Optional: store booking details
    localStorage.setItem("bookingData", JSON.stringify({ ...form, pkg }));

    navigate("/payment", { state: pkg });
  };

  return (
    <motion.div
      className="booking-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >

      {/* LEFT SIDE FORM */}
      <motion.div
        className="form-section"
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
      >
        <h2>Complete Your Booking ✈️</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="date"
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="people"
            placeholder="Number of Travelers"
            onChange={handleChange}
            required
          />

          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Confirm Booking
          </motion.button>
        </form>
      </motion.div>

      {/* RIGHT SIDE PACKAGE */}
      <motion.div
        className="summary"
        initial={{ x: 80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
      >
        <img src={pkg.image} alt={pkg.name} />

        <h3>{pkg.name}</h3>
        <p>{pkg.days} Days</p>
        <p className="price">₹{pkg.price}</p>

        <div className="details">
          <p>✔ Free Cancellation</p>
          <p>✔ Breakfast Included</p>
          <p>✔ 24/7 Support</p>
        </div>

        <button
          style={{ marginTop: "10px" }}
          onClick={() => navigate("/packages")}
        >
          Change Package
        </button>
      </motion.div>

    </motion.div>
  );
}

export default Booking;