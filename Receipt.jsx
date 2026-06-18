import "../styles/Receipt.css";

function Receipt({

 bookingId,
 name,
 email,
 phone,
 roomType,
 checkIn,
 checkOut,
 guests,
 amount

}) {

 return (

  <div className="receipt-card">

   <div className="receipt-header">

    <h1>ROYAL PALACE</h1>

    <p>Luxury Hotel & Resort</p>

   </div>

   <h2>
    Booking Receipt
   </h2>

   <div className="receipt-details">

    <p>
     Booking ID :
     <strong>{bookingId}</strong>
    </p>

    <p>
     Guest :
     <strong>{name}</strong>
    </p>

    <p>
     Email :
     <strong>{email}</strong>
    </p>

    <p>
     Phone :
     <strong>{phone}</strong>
    </p>

    <p>
     Room :
     <strong>{roomType}</strong>
    </p>

    <p>
     Check In :
     <strong>{checkIn}</strong>
    </p>

    <p>
     Check Out :
     <strong>{checkOut}</strong>
    </p>

    <p>
     Guests :
     <strong>{guests}</strong>
    </p>

    <p>
     Amount Paid :
     <strong>₹{amount}</strong>
    </p>

   </div>

   <button>
    Download Receipt
   </button>

  </div>

 );
}

export default Receipt;