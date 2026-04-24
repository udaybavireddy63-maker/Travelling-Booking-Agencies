import "./Payment.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const pkg = location.state || {
    name: "Goa Beach Escape",
    price: 5000,
    days: 3,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
  };

  const booking = JSON.parse(localStorage.getItem("bookingData")) || {};

  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: ""
  });

  const handleChange = (e) => {
    setCard({ ...card, [e.target.name]: e.target.value });
  };

  const total = pkg.price + 500;

  const handlePayment = (e) => {
    e.preventDefault();

    // save completed booking
    localStorage.setItem(
      "lastBooking",
      JSON.stringify({ ...booking, pkg, total })
    );

    navigate("/success");
  };

  return (
    <motion.div className="payment-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      
      {/* FORM */}
      <motion.div className="payment-form" initial={{ x: -60 }} animate={{ x: 0 }}>
        <h2>Payment 💳</h2>

        <form onSubmit={handlePayment}>
          <input name="number" placeholder="Card Number" onChange={handleChange} required />
          <input name="name" placeholder="Card Holder Name" onChange={handleChange} required />
          <input name="expiry" placeholder="MM/YY" onChange={handleChange} required />
          <input name="cvv" placeholder="CVV" onChange={handleChange} required />

          <button type="submit">Pay ₹{total}</button>
        </form>
      </motion.div>

      {/* SUMMARY */}
      <motion.div className="payment-summary" initial={{ x: 60 }} animate={{ x: 0 }}>
        <img src={pkg.image} alt={pkg.name} />
        <h3>{pkg.name}</h3>
        <p>{pkg.days} Days</p>

        <div className="bill">
          <p>Package: ₹{pkg.price}</p>
          <p>Taxes: ₹500</p>
          <hr />
          <h4>Total: ₹{total}</h4>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Payment;