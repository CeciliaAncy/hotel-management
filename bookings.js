const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/create", (req,res)=>{

 const {

   name,
   email,
   phone,
   roomType,
   checkIn,
   checkOut,
   guests,
   amount

 } = req.body;

 const bookingId =
 "HTL" +
 Date.now();

 const sql = `
 INSERT INTO bookings
 (
 booking_id,
 name,
 email,
 phone,
 room_type,
 checkin_date,
 checkout_date,
 guests,
 total_amount,
 status
 )
 VALUES (?,?,?,?,?,?,?,?,?,?)
 `;

 db.query(

 sql,

 [
  bookingId,
  name,
  email,
  phone,
  roomType,
  checkIn,
  checkOut,
  guests,
  amount,
  "Confirmed"
 ],

 (err,result)=>{

  if(err){

   return res.status(500)
   .json(err);
  }

  res.json({

   success:true,

   bookingId

  });

 }

 );

});

module.exports = router;