const mongoose = require('mongoose');
require('dotenv').config();
const Movie = require('./models/Movie');

// Sample movie data
const sampleMovies = [
  {
    title: 'Avatar: The Way of Water',
    image: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',
    locations: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata'],
    timings: [
      { location: 'Mumbai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Delhi', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Bangalore', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Chennai', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Kolkata', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'Pathaan',
    image: 'https://image.tmdb.org/t/p/w500/lZ2sOCMCcGaPppaXj0Wiv0S7A08.jpg',
    locations: ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Hyderabad'],
    timings: [
      { location: 'Mumbai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Delhi', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Bangalore', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Pune', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Hyderabad', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'RRR',
    image: 'https://image.tmdb.org/t/p/w500/nEufeZlyAOLqO2brrs0lvvCSlh1.jpg',
    locations: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad'],
    timings: [
      { location: 'Mumbai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Delhi', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Bangalore', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Chennai', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Hyderabad', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'Top Gun: Maverick',
    image: 'https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg',
    locations: ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Kolkata'],
    timings: [
      { location: 'Mumbai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Delhi', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Bangalore', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Pune', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Kolkata', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'KGF: Chapter 2',
    image: 'https://image.tmdb.org/t/p/w500/2Ymj8Xz6UaYnmh7V1o1ZjvDh6Ky.jpg',
    locations: ['Mumbai', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune'],
    timings: [
      { location: 'Mumbai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Bangalore', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Chennai', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Hyderabad', times: ['1:00 PM', '5:00 PM', '9:00 PM'] },
      { location: 'Pune', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] }
    ]
  },
  {
    title: 'Doctor Strange: Multiverse of Madness',
    image: 'https://image.tmdb.org/t/p/w500/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg',
    locations: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata'],
    timings: [
      { location: 'Mumbai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Delhi', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Bangalore', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Chennai', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Kolkata', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'Brahmastra',
    image: 'https://image.tmdb.org/t/p/w500/rZvh8UuJBh6Yq9tTZVpMtQg8lFT.jpg',
    locations: ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Hyderabad'],
    timings: [
      { location: 'Mumbai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Delhi', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Bangalore', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Pune', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Hyderabad', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'The Batman',
    image: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',
    locations: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata'],
    timings: [
      { location: 'Mumbai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Delhi', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Bangalore', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Chennai', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Kolkata', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'Oppenheimer',
    image: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2.jpg',
    locations: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Pune'],
    timings: [
      { location: 'Mumbai', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Delhi', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Bangalore', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Chennai', times: ['1:00 PM', '5:00 PM', '9:00 PM'] },
      { location: 'Pune', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] }
    ]
  },
  {
    title: 'Barbie',
    image: 'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg',
    locations: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Kolkata'],
    timings: [
      { location: 'Mumbai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Delhi', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Bangalore', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Hyderabad', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Kolkata', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'Spider-Man: Across the Spider-Verse',
    image: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
    locations: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Pune'],
    timings: [
      { location: 'Mumbai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Delhi', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Bangalore', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Chennai', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Pune', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'Guardians of the Galaxy Vol. 3',
    image: 'https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg',
    locations: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Kolkata'],
    timings: [
      { location: 'Mumbai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Delhi', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Bangalore', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Hyderabad', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Kolkata', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'John Wick: Chapter 4',
    image: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg',
    locations: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Pune'],
    timings: [
      { location: 'Mumbai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Delhi', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Bangalore', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Chennai', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Pune', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'Mission: Impossible - Dead Reckoning Part One',
    image: 'https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYdd9hzW.jpg',
    locations: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Kolkata'],
    timings: [
      { location: 'Mumbai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Delhi', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Bangalore', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Hyderabad', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Kolkata', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'The Super Mario Bros. Movie',
    image: 'https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg',
    locations: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Pune'],
    timings: [
      { location: 'Mumbai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Delhi', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Bangalore', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Chennai', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Pune', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'Vikram',
    image: 'https://image.tmdb.org/t/p/w500/okngd1G1VzcXU2dPkEe1rN9Oct.jpg',
    locations: ['Chennai', 'Bangalore', 'Mumbai', 'Delhi', 'Hyderabad'],
    timings: [
      { location: 'Chennai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Bangalore', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Mumbai', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Delhi', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Hyderabad', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'Ponniyin Selvan: I',
    image: 'https://image.tmdb.org/t/p/w500/iDEg7GJYiJd5VQgC8SIhQ9W3P8.jpg',
    locations: ['Chennai', 'Bangalore', 'Mumbai', 'Delhi', 'Kolkata'],
    timings: [
      { location: 'Chennai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Bangalore', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Mumbai', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Delhi', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Kolkata', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'Coffee with Kadhal',
    image: 'https://image.tmdb.org/t/p/w500/7VzqQJGJ3oL4Q1k5V5V5V5V5V5.jpg', // Placeholder, actual might not be available
    locations: ['Chennai', 'Bangalore', 'Pune', 'Hyderabad', 'Mumbai'],
    timings: [
      { location: 'Chennai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Bangalore', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Pune', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Hyderabad', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Mumbai', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'Oh My Dog',
    image: 'https://image.tmdb.org/t/p/w500/placeholder.jpg', // Placeholder
    locations: ['Chennai', 'Bangalore', 'Mumbai', 'Delhi', 'Pune'],
    timings: [
      { location: 'Chennai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Bangalore', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Mumbai', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Delhi', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Pune', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'Naachiyaar',
    image: 'https://image.tmdb.org/t/p/w500/placeholder.jpg', // Placeholder
    locations: ['Chennai', 'Bangalore', 'Hyderabad', 'Mumbai', 'Delhi'],
    timings: [
      { location: 'Chennai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Bangalore', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Hyderabad', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Mumbai', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Delhi', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  },
  {
    title: 'Master',
    image: 'https://image.tmdb.org/t/p/w500/1aX7BWU7CdY6k5UyZ4hQ5LmZAQ.jpg',
    locations: ['Chennai', 'Bangalore', 'Mumbai', 'Delhi', 'Pune'],
    timings: [
      { location: 'Chennai', times: ['10:00 AM', '2:00 PM', '6:00 PM', '9:00 PM'] },
      { location: 'Bangalore', times: ['11:00 AM', '3:00 PM', '7:00 PM', '10:00 PM'] },
      { location: 'Mumbai', times: ['10:30 AM', '2:30 PM', '6:30 PM', '9:30 PM'] },
      { location: 'Delhi', times: ['12:00 PM', '4:00 PM', '8:00 PM'] },
      { location: 'Pune', times: ['1:00 PM', '5:00 PM', '9:00 PM'] }
    ]
  }
];

// Seed function
const seedMovies = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/bookmyshow', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('✅ Connected to MongoDB');

    // Clear existing movies
    await Movie.deleteMany({});
    console.log('🗑️  Cleared existing movies');

    // Insert sample movies
    const movies = await Movie.insertMany(sampleMovies);
    console.log(`✅ Seeded ${movies.length} movies successfully`);

    // Display seeded movies
    console.log('\n📽️  Seeded Movies:');
    movies.forEach((movie, index) => {
      console.log(`${index + 1}. ${movie.title} - Locations: ${movie.locations.join(', ')}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seed function
seedMovies();

