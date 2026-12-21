
import 'dotenv/config';
import mongoose from 'mongoose';
import { User } from './src/models.js';

async function makeHost() {
  try {
    await mongoose.connect(
      process.env.MONGO_URI ||
      'mongodb://127.0.0.1:27017/client_fitness_tracker'
    );

    const user = await User.findOne({
      email: 'madhanr32761@gmail.com'
    });

    if (!user) {
      throw new Error('Account not found.');
    }

    if (user.role === 'host') {
      console.log('This account is already a Host.');
      return;
    }

    if (user.role !== 'trainer') {
      throw new Error('Only a Trainer account can be converted.');
    }

    user.role = 'host';
    await user.save();

    console.log('\nSUCCESS! ACCOUNT CONVERTED TO HOST.');
    console.log('Name:', user.name);
    console.log('Email:', user.email);
    console.log('New role:', user.role);
    console.log('Existing client records have been preserved.');

  } catch (error) {
    console.error('ERROR:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

makeHost();
