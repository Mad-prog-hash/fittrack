
import 'dotenv/config';
import mongoose from 'mongoose';
import { User } from './src/models.js';

async function checkAccount() {
  try {
    await mongoose.connect(
      process.env.MONGO_URI ||
      'mongodb://127.0.0.1:27017/client_fitness_tracker'
    );

    const user = await User.findOne({
      email: 'madhanr32761@gmail.com'
    }).select('name email role');

    if (!user) {
      console.log('No account found.');
    } else {
      console.log('\nACCOUNT FOUND');
      console.log('Name:', user.name);
      console.log('Email:', user.email);
      console.log('Current role:', user.role);
    }

  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

checkAccount();
