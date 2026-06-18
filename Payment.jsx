import { motion } from "framer-motion";
import "../styles/Payment.css";

function Payment({
  name,
  roomType,
  amount,
  setStep
}) {

  const handlePayment = () => {
    alert("Payment Successful");
    setStep(3);
  };

  return (

    <motion.div
      className="payment-card"
      initial={{ opacity:0,y:30 }}
      animate={{ opacity:1,y:0 }}
    >

      <h2>Secure Payment</h2>

      <div className="payment-summary">

        <p>
          Guest :
          <strong>{name}</strong>
        </p>

        <p>
          Room :
          <strong>{roomType}</strong>
        </p>

        <p>
          Total :
          <strong>₹{amount}</strong>
        </p>

      </div>

      <div className="payment-methods">

        <div className="pay-option">
          💳 Credit / Debit Card
        </div>

        <div className="pay-option">
          📱 UPI Payment
        </div>

        <div className="pay-option">
          🏦 Net Banking
        </div>

      </div>

      <input
        type="text"
        placeholder="Card Number"
      />

      <div className="payment-row">

        <input
          type="text"
          placeholder="MM/YY"
        />

        <input
          type="password"
          placeholder="CVV"
        />

      </div>

      <button
        className="pay-btn"
        onClick={handlePayment}
      >
        Pay ₹{amount}
      </button>

    </motion.div>

  );
}

export default Payment;