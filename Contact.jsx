import { motion } from "framer-motion";
import {
 FaPhone,
 FaEnvelope,
 FaMapMarkerAlt,
 FaInstagram,
 FaFacebook,
 FaTwitter
} from "react-icons/fa";

import "../styles/Contact.css";

function Contact() {

 return (

  <div className="contact-page">

   <motion.div
    className="contact-left"
    initial={{x:-100,opacity:0}}
    animate={{x:0,opacity:1}}
   >

    <h1>Contact Royal Palace</h1>

    <p>
      We are available 24/7 for your comfort.
    </p>

    <div className="contact-info">

      <div>
        <FaPhone />
        +91 9876543210
      </div>

      <div>
        <FaEnvelope />
        reservations@royalpalace.com
      </div>

      <div>
        <FaMapMarkerAlt />
        Chennai, Tamil Nadu
      </div>

    </div>

    <div className="socials">

      <FaInstagram />

      <FaFacebook />

      <FaTwitter />

    </div>

   </motion.div>

   <motion.div
    className="contact-right"
    initial={{x:100,opacity:0}}
    animate={{x:0,opacity:1}}
   >

    <form>

      <input
       type="text"
       placeholder="Full Name"
      />

      <input
       type="email"
       placeholder="Email Address"
      />

      <input
       type="text"
       placeholder="Subject"
      />

      <textarea
       placeholder="Write your message..."
      ></textarea>

      <button>
       Send Message
      </button>

    </form>

   </motion.div>

  </div>
 );
}

export default Contact;