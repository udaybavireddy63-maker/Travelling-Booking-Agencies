import "./Success.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Success() {
  const navigate = useNavigate();
  const booking = JSON.parse(localStorage.getItem("lastBooking"));

  return (
    <motion.div className="success-page" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
      
      <div className="success-card">
        <h1>🎉 Booking Confirmed!</h1>
        <p>Your trip has been successfully booked.</p>

        {booking && (
          <div className="summary">
            <h3>{booking.pkg.name}</h3>
            <p>{booking.pkg.days} Days</p>
            <p>Total Paid: ₹{booking.total}</p>
          </div>
        )}

        <button onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>

    </motion.div>
  );
}

export default Success;