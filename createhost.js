
import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { User } from './src/models.js';

const rl = readline.createInterface({
  input: stdin,
  output: stdout
});

async function createHost() {
  try {
    console.log('\nCLIENT FITNESS TRACKER - HOST SETUP\n');

    const name = await rl.question('Enter Host name: ');
    const email = 'madhanr32761@gmail.com';

    const password = await rl.question(
      'Create your Host password (minimum 8 characters): '
    );

    if (!name.trim() || password.length < 8) {
      throw new Error('Enter a name and a password of at least 8 characters.');
    }

    await mongoose.connect(
      process.env.MONGO_URI ||
      'mongodb://127.0.0.1:27017/client_fitness_tracker'
    );

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new Error(
        'This email already has an account. No account was changed.'
      );
    }

    const host = await User.create({
      name: name.trim(),
      email,
      password: await bcrypt.hash(password, 12),
      role: 'host'
    });

    console.log('\nHOST ACCOUNT CREATED SUCCESSFULLY!');
    console.log('Email:', host.email);
    console.log('Role:', host.role);
    console.log('You can now log in using your Host credentials.');

  } catch (error) {
    console.error('\nHOST SETUP FAILED:', error.message);
  } finally {
    rl.close();
    await mongoose.disconnect().catch(() => {});
  }
}

createHost();
