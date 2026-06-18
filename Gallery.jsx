import { useState } from "react";
import { motion } from "framer-motion";
import "../styles/Gallery.css";

function Gallery() {

 const [category,setCategory] = useState("All");

 const galleryData = [

  {
   image:"https://images.unsplash.com/photo-1566073771259-6a8506099945",
   title:"Presidential Suite",
   category:"Rooms"
  },

  {
   image:"https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
   title:"Luxury Lobby",
   category:"Hotel"
  },

  {
   image:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
   title:"Royal Bedroom",
   category:"Rooms"
  },

  {
   image:"https://images.unsplash.com/photo-1578683010236-d716f9a3f461",
   title:"Infinity Pool",
   category:"Amenities"
  },

  {
   image:"https://images.unsplash.com/photo-1445019980597-93fa8acb246c",
   title:"Family Suite",
   category:"Rooms"
  },

  {
   image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
   title:"Fine Dining",
   category:"Dining"
  },

  {
   image:"https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
   title:"Luxury Restaurant",
   category:"Dining"
  },

  {
   image:"https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
   title:"Spa & Wellness",
   category:"Amenities"
  }

 ];

 const filtered =
 category==="All"
 ? galleryData
 : galleryData.filter(
 item=>item.category===category
 );

 return (

 <div className="gallery-page">

  <section className="gallery-banner">

   <h1>Luxury Gallery</h1>

   <p>
    Discover elegance through every corner
   </p>

  </section>

  <div className="gallery-filters">

   <button
    onClick={()=>setCategory("All")}
   >
    All
   </button>

   <button
    onClick={()=>setCategory("Rooms")}
   >
    Rooms
   </button>

   <button
    onClick={()=>setCategory("Dining")}
   >
    Dining
   </button>

   <button
    onClick={()=>setCategory("Amenities")}
   >
    Amenities
   </button>

   <button
    onClick={()=>setCategory("Hotel")}
   >
    Hotel
   </button>

  </div>

  <div className="gallery-grid">

   {filtered.map((item,index)=>(

    <motion.div
     key={index}
     className="gallery-card"
     whileHover={{
      scale:1.03
     }}
    >

      <img
       src={item.image}
       alt=""
      />

      <div className="overlay">

       <h3>{item.title}</h3>

       <span>{item.category}</span>

      </div>

    </motion.div>

   ))}

  </div>

 </div>

 );
}

export default Gallery;