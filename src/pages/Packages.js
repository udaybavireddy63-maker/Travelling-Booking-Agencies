import "./Packages.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const data = [
  {
    name: "Goa Beach Escape",
    price: 5000,
    days: 3,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Manali Snow Adventure",
    price: 12000,
    days: 5,
    image: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Kerala Backwaters",
    price: 9000,
    days: 4,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Maldives Luxury Stay",
    price: 50000,
    days: 3,
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Dubai City Tour",
    price: 25000,
    days: 4,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Paris Romantic Trip",
    price: 45000,
    days: 6,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Bali Island Escape",
    price: 30000,
    days: 5,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Thailand Beach Tour",
    price: 20000,
    days: 5,
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Kashmir Paradise",
    price: 15000,
    days: 5,
    image: "https://images.unsplash.com/photo-1597047084897-51e81819a499?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Ladakh Adventure",
    price: 18000,
    days: 6,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Singapore City Lights",
    price: 35000,
    days: 4,
    image: "https://images.unsplash.com/photo-1496939376851-89342e90adcd?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Switzerland Alps",
    price: 60000,
    days: 7,
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80"
  }
];

function Packages() {
  const navigate = useNavigate();

  return (
    <div className="container">
      {data.map((item, i) => (
        <motion.div
          className="card"
          key={i}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.15 }}
          whileHover={{ scale: 1.05 }}
        >
          {/* IMAGE */}
          <div className="image-wrapper">
            <img src={item.image} alt={item.name} loading="lazy" />

            {/* OVERLAY TEXT */}
            <div className="overlay">
              <h3>{item.name}</h3>
            </div>
          </div>

          {/* DETAILS */}
          <div className="card-body">
            <p>{item.days} Days</p>
            <p className="price">₹{item.price}</p>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate("/booking", { state: item })}
            >
              Book Now
            </motion.button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default Packages;