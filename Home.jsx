import { motion } from "framer-motion";
import { FaSwimmingPool,
  FaSpa,
  FaUtensils,
  FaWifi
} from "react-icons/fa";
import "../styles/Home.css";
function Home() {
  const rooms = [
    {
      name: "Deluxe Suite",
      price: "₹6,500"
    },
    {
      name: "Executive Room",
      price: "₹9,500"
    },
    {
      name: "Presidential Suite",
      price: "₹15,000"
    }
  ];

  return (
    <div>

      {/* HERO */}

      <section className="hero">

        <div className="overlay">

          <motion.h1
            initial={{ opacity:0, y:-50 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:1 }}
          >
            Experience Luxury
          </motion.h1>

          <motion.p
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            transition={{ delay:0.5 }}
          >
            Where Elegance Meets Comfort
          </motion.p>

          <motion.button
            whileHover={{
              scale:1.1
            }}
          >
            Reserve Now
          </motion.button>

        </div>

      </section>

      {/* AMENITIES */}

      <section className="amenities">

        <h2>Luxury Amenities</h2>

        <div className="amenity-grid">

          <motion.div
            whileHover={{ y:-10 }}
            className="amenity-card"
          >
            <FaSwimmingPool size={40}/>
            <h3>Infinity Pool</h3>
          </motion.div>

          <motion.div
            whileHover={{ y:-10 }}
            className="amenity-card"
          >
            <FaSpa size={40}/>
            <h3>Spa & Wellness</h3>
          </motion.div>

          <motion.div
            whileHover={{ y:-10 }}
            className="amenity-card"
          >
            <FaUtensils size={40}/>
            <h3>Fine Dining</h3>
          </motion.div>

          <motion.div
            whileHover={{ y:-10 }}
            className="amenity-card"
          >
            <FaWifi size={40}/>
            <h3>Free WiFi</h3>
          </motion.div>

        </div>

      </section>

      {/* ROOMS */}

      <section className="featured-rooms">

        <h2>Featured Rooms</h2>

        <div className="room-grid">

          {rooms.map((room,index)=>(
            <motion.div
              key={index}
              className="room-card"
              whileHover={{
                scale:1.05
              }}
            >

              <img
                src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304"
                alt=""
              />

              <div className="room-content">

                <h3>{room.name}</h3>

                <p>{room.price}/Night</p>

                <button>
                  Explore
                </button>

              </div>

            </motion.div>
          ))}

        </div>

      </section>

      {/* CTA */}

      <section className="cta">

        <h2>
          Your Dream Vacation Starts Here
        </h2>

        <button>
          Book Luxury Stay
        </button>

      </section>

    </div>
  );
}

export default Home;