
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { User } from './src/models.js';

dotenv.config({ path: './.env' });

async function enableHostAccess() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI not found in backend/.env');
    }

    await mongoose.connect(process.env.MONGO_URI);

    const user = await User.findOne({
      email: 'madhanr32761@gmail.com'
    });

    if (!user) {
      console.log('Account not found.');
      return;
    }

    // Keep your existing Trainer role
    user.role = 'trainer';

    // Enable Host access too
    user.hostAccess = true;

    await user.save();

    console.log('Account updated successfully!');
    console.log('Name:', user.name);
    console.log('Role:', user.role);
    console.log('Host access:', user.hostAccess);

  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

enableHostAccess();
