const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Showtime = require('../models/Showtime');
const User = require('../models/User');
const { sendTicketEmail } = require('../utils/emailService');
const Razorpay = require('razorpay');
const crypto = require('crypto');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Create Razorpay Order
router.post('/razorpay-order', async (req, res) => {
  try {
    const { amount } = req.body;
    const options = {
      amount: Math.round(amount * 100), // amount in smallest currency unit (paise)
      currency: "INR",
      receipt: `receipt_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);
    res.status(201).json(order);
  } catch (err) {
    console.error('Razorpay Order Error:', err);
    res.status(500).json({ message: 'Failed to create Razorpay order' });
  }
});

// Create a new booking (with Razorpay verification)
router.post('/', async (req, res) => {
  try {
    const { userId, showtimeId, seats, totalAmount, paymentId, razorpay_order_id, razorpay_signature } = req.body;

    // Verify Payment Signature
    if (razorpay_order_id && razorpay_signature) {
      const body = razorpay_order_id + "|" + paymentId;
      const expectedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(body.toString())
        .digest("hex");

      if (expectedSignature !== razorpay_signature) {
        return res.status(400).json({ message: "Invalid payment signature" });
      }
    }

    const showtime = await Showtime.findById(showtimeId);
    if (!showtime) throw new Error('Showtime not found');

    showtime.seats.forEach(seat => {
      if (seats.includes(seat.id)) seat.status = 'occupied';
    });
    await showtime.save();

    const booking = new Booking({
      userId: userId || 'guest',
      showtimeId,
      seats,
      snacks: req.body.snacks || [],
      totalAmount,
      type: 'movie',
      paymentId: paymentId || `pay_${Date.now()}`
    });

    const savedBooking = await booking.save();

    // Send Confirmation Email (Async)
    try {
      const populatedUser = await User.findById(userId);
      const populatedShowtime = await Showtime.findById(showtimeId).populate('movie theater');
      if (populatedUser && populatedShowtime) {
        sendTicketEmail(savedBooking, populatedUser, populatedShowtime);
      }
    } catch (emailErr) {
      console.error('Email Trigger Error:', emailErr);
    }

    res.status(201).json(savedBooking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Create a standalone lounge order
router.post('/lounge', async (req, res) => {
  try {
    console.log('Lounge Request Body:', JSON.stringify(req.body, null, 2));
    const { userId, snacks, totalAmount, date } = req.body;
    const booking = new Booking({
      userId,
      snacks,
      totalAmount,
      type: 'lounge',
      date: date || new Date(),
      paymentId: `lounge_${Date.now()}`
    });
    const saved = await booking.save();
    console.log('Lounge Order Saved:', saved._id);
    res.status(201).json(saved);
  } catch (err) {
    console.error('Lounge Order API Error:', err);
    res.status(400).json({ message: err.message });
  }
});

// Add snacks to an existing booking
router.put('/:id/snacks', async (req, res) => {
  try {
    const { snacks, additionalAmount } = req.body;
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    booking.snacks = [...booking.snacks, ...snacks];
    booking.totalAmount += additionalAmount;
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Cancel a booking
router.delete('/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    if (booking.showtimeId) {
      const showtime = await Showtime.findById(booking.showtimeId);
      if (showtime) {
        showtime.seats.forEach(seat => {
          if (booking.seats.includes(seat.id)) seat.status = 'available';
        });
        await showtime.save();
      }
    }

    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: 'Booking cancelled' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all bookings for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId })
      .populate({
        path: 'showtimeId',
        populate: [{ path: 'movie' }, { path: 'theater' }]
      })
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
