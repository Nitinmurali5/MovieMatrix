const mongoose = require('mongoose');
const dns = require('dns');
require('dotenv').config();

// Force Google DNS for SRV resolution
dns.setServers(['8.8.8.8', '8.8.4.4']);

// Models
const User = require('./models/User');
const Movie = require('./models/Movie');
const Theater = require('./models/Theater');
const Showtime = require('./models/Showtime');
const Booking = require('./models/Booking');

const LOCAL_URI = 'mongodb://localhost:27017/moviematrix';
// Corrected Cluster URI (removed brackets)
const CLUSTER_URI = 'mongodb+srv://muralinitin5_db_user:nitin2501@mern.ceg4zme.mongodb.net/moviematrix?retryWrites=true&w=majority&appName=MERN';

async function migrateData() {
  try {
    console.log('🚀 Starting Migration Process...');

    // 1. Fetch data from Local
    console.log('📡 Connecting to Localhost MongoDB...');
    const localConn = await mongoose.createConnection(LOCAL_URI).asPromise();
    console.log('✅ Connected to Local');

    const models = [
      { name: 'User', schema: User.schema },
      { name: 'Movie', schema: Movie.schema },
      { name: 'Theater', schema: Theater.schema },
      { name: 'Showtime', schema: Showtime.schema },
      { name: 'Booking', schema: Booking.schema }
    ];

    const dataDump = {};

    for (const m of models) {
      const LocalModel = localConn.model(m.name, m.schema);
      console.log(`📦 Fetching ${m.name}s...`);
      dataDump[m.name] = await LocalModel.find({}).lean();
      console.log(`✔️ Found ${dataDump[m.name].length} ${m.name}s`);
    }

    await localConn.close();
    console.log('🔌 Disconnected from Localhost');

    // 2. Push data to Cluster
    console.log('\n📡 Connecting to MongoDB Atlas Cluster...');
    const clusterConn = await mongoose.createConnection(CLUSTER_URI).asPromise();
    console.log('✅ Connected to Cluster');

    for (const m of models) {
      const ClusterModel = clusterConn.model(m.name, m.schema);
      
      // Optional: Clear existing cluster data for a clean sync
      console.log(`🧹 Clearing existing ${m.name}s in Cluster...`);
      await ClusterModel.deleteMany({});

      if (dataDump[m.name].length > 0) {
        console.log(`📤 Uploading ${dataDump[m.name].length} ${m.name}s to Cluster...`);
        await ClusterModel.insertMany(dataDump[m.name]);
        console.log(`🎉 ${m.name} migration complete!`);
      } else {
        console.log(`ℹ️ No ${m.name} data to migrate.`);
      }
    }

    await clusterConn.close();
    console.log('\n✨ Migration finished successfully! Both databases are now in sync.');

  } catch (error) {
    console.error('❌ Migration Failed:', error);
  } finally {
    process.exit();
  }
}

migrateData();
