import { motion } from "framer-motion";
import "../styles/Rooms.css";

function Rooms() {

  const rooms = [

    {
      id:1,
      title:"Classic Room",
      price:"₹4,500",
      size:"250 sq.ft",
      guests:"2 Guests",
      image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
      desc:"Elegant room with queen bed and city view."
    },

    {
      id:2,
      title:"Deluxe Room",
      price:"₹6,500",
      size:"350 sq.ft",
      guests:"2 Guests",
      image:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304",
      desc:"Luxury room with king-size bed and smart controls."
    },

    {
      id:3,
      title:"Executive Room",
      price:"₹8,500",
      size:"450 sq.ft",
      guests:"3 Guests",
      image:"https://images.unsplash.com/photo-1566665797739-1674de7a421a",
      desc:"Business-class room with work desk and lounge access."
    },

    {
      id:4,
      title:"Family Suite",
      price:"₹11,500",
      size:"650 sq.ft",
      guests:"5 Guests",
      image:"https://images.unsplash.com/photo-1445019980597-93fa8acb246c",
      desc:"Perfect family accommodation with separate living area."
    },

    {
      id:5,
      title:"Honeymoon Suite",
      price:"₹13,500",
      size:"700 sq.ft",
      guests:"2 Guests",
      image:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
      desc:"Romantic suite with jacuzzi and candle-light dining."
    },

    {
      id:6,
      title:"Ocean View Suite",
      price:"₹15,500",
      size:"800 sq.ft",
      guests:"3 Guests",
      image:"https://images.unsplash.com/photo-1578683010236-d716f9a3f461",
      desc:"Private balcony overlooking the ocean."
    },

    {
      id:7,
      title:"Club Lounge Suite",
      price:"₹18,500",
      size:"950 sq.ft",
      guests:"3 Guests",
      image:"https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
      desc:"Exclusive lounge access and premium concierge service."
    },

    {
      id:8,
      title:"Royal Suite",
      price:"₹22,500",
      size:"1200 sq.ft",
      guests:"4 Guests",
      image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
      desc:"Luxury living room, dining space and premium amenities."
    },

    {
      id:9,
      title:"Presidential Suite",
      price:"₹35,000",
      size:"2000 sq.ft",
      guests:"6 Guests",
      image:"https://images.unsplash.com/photo-1566073771259-6a8506099945",
      desc:"The most luxurious suite with private butler service."
    }

  ];

  return (
    <div className="rooms-page">

      <section className="rooms-banner">
        <h1>Luxury Rooms & Suites</h1>
        <p>Experience world-class comfort and elegance</p>
      </section>

      <div className="category-buttons">
        <button>All</button>
        <button>Luxury</button>
        <button>Family</button>
        <button>Business</button>
        <button>Romantic</button>
        <button>Suites</button>
      </div>

      <section className="rooms-container">

        {rooms.map((room) => (

          <motion.div
            key={room.id}
            className="room-card"
            whileHover={{
              y:-10,
              scale:1.03
            }}
          >

            <div className="image-container">

              <img
                src={room.image}
                alt={room.title}
              />

              <div className="badge">
                Bestseller
              </div>

            </div>

            <div className="room-info">

              <h2>{room.title}</h2>

              <p>{room.desc}</p>

              <div className="room-details">

                <span>📏 {room.size}</span>

                <span>👥 {room.guests}</span>

              </div>

              <div className="features">

                <span>🏊 Pool</span>
                <span>🍽 Breakfast</span>
                <span>📶 WiFi</span>
                <span>🚗 Parking</span>

              </div>

              <div className="price-row">

                <span>{room.price}/Night</span>

                <button>
                  Reserve
                </button>

              </div>

            </div>

          </motion.div>

        ))}

      </section>

    </div>
  );
}

export default Rooms;