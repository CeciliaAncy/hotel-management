import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import Swal from "sweetalert2";

import "../styles/Booking.css";

import Payment from "./Payment";
import Receipt from "./Receipt";

function Booking() {

  const [step, setStep] = useState(1);

  const [bookingId, setBookingId] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [roomType, setRoomType] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");

  const amount =
    roomType === "Presidential Suite"
      ? 35000
      : roomType === "Executive Suite"
      ? 9500
      : roomType === "Deluxe Room"
      ? 6500
      : 0;

  const handleBooking = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/bookings/create",
        {
          name,
          email,
          phone,
          roomType,
          checkIn,
          checkOut,
          guests,
          amount
        }
      );

      setBookingId(res.data.bookingId);

      Swal.fire({
        icon: "success",
        title: "Booking Details Saved",
        text: "Proceed to Payment"
      });

      setStep(2);

    } catch (error) {

      console.log(error);

      Swal.fire({
        icon: "error",
        title: "Booking Failed",
        text: "Please try again"
      });

    }
  };

  return (

    <div className="booking-page">

      <div className="booking-header">

        <h1>Reserve Your Luxury Stay</h1>

        <p>
          Personalized booking experience
        </p>

      </div>

      <div className="progress-container">

        <div className={`circle ${step >= 1 ? "active" : ""}`}>
          1
        </div>

        <div className="line"></div>

        <div className={`circle ${step >= 2 ? "active" : ""}`}>
          2
        </div>

        <div className="line"></div>

        <div className={`circle ${step >= 3 ? "active" : ""}`}>
          3
        </div>

      </div>

      {step === 1 && (

        <motion.div
          className="booking-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >

          <form onSubmit={handleBooking}>

            <div className="input-row">

              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />

            </div>

            <div className="input-row">

              <input
                type="text"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
                required
              />

              <input
                type="number"
                placeholder="Guests"
                value={guests}
                onChange={(e) =>
                  setGuests(e.target.value)
                }
                required
              />

            </div>

            <div className="input-row">

              <input
                type="date"
                value={checkIn}
                onChange={(e) =>
                  setCheckIn(e.target.value)
                }
                required
              />

              <input
                type="date"
                value={checkOut}
                onChange={(e) =>
                  setCheckOut(e.target.value)
                }
                required
              />

            </div>

            <div className="input-row">

              <select
                value={roomType}
                onChange={(e) =>
                  setRoomType(e.target.value)
                }
                required
              >

                <option value="">
                  Select Room
                </option>

                <option value="Deluxe Room">
                  Deluxe Room
                </option>

                <option value="Executive Suite">
                  Executive Suite
                </option>

                <option value="Presidential Suite">
                  Presidential Suite
                </option>

              </select>

            </div>

            <div className="extras">

              <h3>
                Additional Services
              </h3>

              <label>
                <input type="checkbox" />
                Spa Access
              </label>

              <label>
                <input type="checkbox" />
                Airport Pickup
              </label>

              <label>
                <input type="checkbox" />
                Breakfast Included
              </label>

            </div>

            <div className="booking-summary">

              <h3>
                Booking Summary
              </h3>

              <p>
                Room: {roomType || "Not Selected"}
              </p>

              <p>
                Guests: {guests || 0}
              </p>

              <p>
                Total Amount: ₹{amount}
              </p>

            </div>

            <button
              type="submit"
              className="book-btn"
            >
              Continue To Payment
            </button>

          </form>

        </motion.div>

      )}

      {step === 2 && (

        <Payment
          name={name}
          roomType={roomType}
          amount={amount}
          setStep={setStep}
        />

      )}

      {step === 3 && (

        <Receipt
          bookingId={bookingId}
          name={name}
          email={email}
          phone={phone}
          roomType={roomType}
          checkIn={checkIn}
          checkOut={checkOut}
          guests={guests}
          amount={amount}
        />

      )}

    </div>

  );
}

export default Booking;