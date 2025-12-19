const mongoose = require('mongoose');
const Movie = require('../models/Movie');
const Booking = require('../models/Booking');

// Snacks menu with prices
const SNACKS_MENU = {
  'Popcorn': 150,
  'Nachos': 120,
  'Cold Drink': 80,
  'Hot Dog': 100,
  'Candy': 50,
  'French Fries': 90
};

// Check MongoDB connection
const checkMongoConnection = () => {
  return mongoose.connection.readyState === 1; // 1 = connected
};

// Create Booking
exports.createBooking = async (req, res) => {
  try {
    console.log('Creating booking with data:', req.body);
    console.log('User ID:', req.userId);
    
    // Check MongoDB connection
    if (!checkMongoConnection()) {
      return res.status(503).json({
        success: false,
        message: 'Database not connected. Please start MongoDB and restart the server.'
      });
    }
    const { movieId, location, timing, seats, snacks, paymentMethod } = req.body;
    const userId = req.userId;

    console.log('Extracted data:', { movieId, location, timing, seats, snacks, paymentMethod, userId });

    // Validate input
    if (!movieId || !location || !timing || !seats || !Array.isArray(seats) || !paymentMethod) {
      console.log('Validation failed:', { movieId, location, timing, seats, paymentMethod });
      return res.status(400).json({
        success: false,
        message: 'Please provide movieId, location, timing, seats array, and payment method'
      });
    }

    // Validate seats
    if (seats.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one seat must be selected'
      });
    }

    console.log('Validation passed, proceeding to create booking...');

    console.log('About to check movie existence...');
    // Check if movie exists
    const movie = await Movie.findById(movieId);
    console.log('Movie found:', movie ? movie.title : 'null');
    if (!movie) {
      return res.status(404).json({
        success: false,
        message: 'Movie not found'
      });
    }

    console.log('About to check location...');
    // Check if location is available for this movie
    if (!movie.locations.includes(location)) {
      console.log('Location not available:', location, 'Available:', movie.locations);
      return res.status(400).json({
        success: false,
        message: 'Selected location is not available for this movie'
      });
    }
    console.log('Location check passed');

    // Validate snacks if provided
    let totalSnacksAmount = 0;
    if (snacks && Array.isArray(snacks)) {
      for (const snack of snacks) {
        if (!snack.name || !snack.quantity || typeof snack.quantity !== 'number' || snack.quantity < 1) {
          return res.status(400).json({
            success: false,
            message: 'Invalid snack format'
          });
        }
        if (!SNACKS_MENU[snack.name]) {
          return res.status(400).json({
            success: false,
            message: `Invalid snack: ${snack.name}`
          });
        }
        snack.price = SNACKS_MENU[snack.name];
        totalSnacksAmount += snack.price * snack.quantity;
      }
    }

    // Validate payment method
    const validPaymentMethods = ['credit_card', 'debit_card', 'upi', 'net_banking', 'wallet'];
    if (!validPaymentMethods.includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment method'
      });
    }

    // Calculate amounts
    const ticketPrice = 200; // Base price per ticket
    const ticketsAmount = seats.length * ticketPrice;
    const snacksAmount = totalSnacksAmount;

    // Create booking
    const booking = new Booking({
      userId,
      movieId,
      location,
      timing,
      seats,
      snacks: snacks || [],
      totalAmount: ticketsAmount + snacksAmount,
      ticketsAmount,
      snacksAmount,
      paymentMethod,
      paymentStatus: 'completed' // Assuming payment is processed successfully
    });

    console.log('Booking object to save:', booking);
    try {
      await booking.save();
      console.log('Booking saved successfully');
    } catch (saveError) {
      console.error('Error saving booking:', saveError);
      return res.status(500).json({
        success: false,
        message: 'Failed to save booking',
        error: saveError.message
      });
    }

    // Populate movie details for response
    try {
      await booking.populate('movieId', 'title');
    } catch (populateError) {
      console.error('Error populating booking:', populateError);
      // Continue without population if it fails
    }

    res.status(201).json({
      success: true,
      message: 'Booking confirmed successfully',
      data: {
        bookingId: booking._id,
        movie: booking.movieId.title,
        location: booking.location,
        timing: booking.timing,
        seats: booking.seats,
        snacks: booking.snacks,
        ticketsAmount: booking.ticketsAmount,
        snacksAmount: booking.snacksAmount,
        totalAmount: booking.totalAmount,
        paymentMethod: booking.paymentMethod,
        paymentStatus: booking.paymentStatus,
        createdAt: booking.createdAt
      }
    });
  } catch (error) {
    // Handle MongoDB-specific errors
    if (error.name === 'MongoServerError' || error.name === 'MongooseError') {
      return res.status(503).json({
        success: false,
        message: 'Database connection error. Please ensure MongoDB is running.',
        error: error.message
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error creating booking',
      error: error.message
    });
  }
};

// Get user's bookings
exports.getMyBookings = async (req, res) => {
  try {
    // Check MongoDB connection
    if (!checkMongoConnection()) {
      return res.status(503).json({
        success: false,
        message: 'Database not connected. Please start MongoDB and restart the server.'
      });
    }

    const userId = req.userId;

    const bookings = await Booking.find({ userId })
      .populate('movieId', 'title')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings.map(booking => ({
        bookingId: booking._id,
        movie: booking.movieId.title,
        location: booking.location,
        timing: booking.timing,
        seats: booking.seats,
        snacks: booking.snacks,
        ticketsAmount: booking.ticketsAmount,
        snacksAmount: booking.snacksAmount,
        totalAmount: booking.totalAmount,
        paymentMethod: booking.paymentMethod,
        paymentStatus: booking.paymentStatus,
        createdAt: booking.createdAt
      }))
    });
  } catch (error) {
    // Handle MongoDB-specific errors
    if (error.name === 'MongoServerError' || error.name === 'MongooseError') {
      return res.status(503).json({
        success: false,
        message: 'Database connection error. Please ensure MongoDB is running.',
        error: error.message
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error fetching bookings',
      error: error.message
    });
  }
};

