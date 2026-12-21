
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import taskRoutes from './src/routes/tasks.js';
import authRoutes from './src/routes/auth.js';
import clientRoutes from './src/routes/clients.js';
import bodyRoutes from './src/routes/bodyComposition.js';
import foodRoutes from './src/routes/foodLogs.js';
import recommendationRoutes from './src/routes/recommendations.js';
import notificationRoutes from './src/routes/notifications.js';
import hostRoutes from './src/routes/host.js';
import workoutRoutes from './src/routes/workouts.js';
import activityRoutes from './src/routes/activity.js';

dotenv.config();

const app = express();

// CORS configuration
const allowedOrigins = [
    'http://localhost:5173',
    'http://127.0.0.1:5173'
];

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests without an Origin header (such as Postman)
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error('CORS blocked origin: ' + origin));
    },
    credentials: true
}));

// Handle preflight requests
app.options(/.*/, cors({
    origin: allowedOrigins,
    credentials: true
}));

app.use(express.json({ limit: '5mb' }));

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        service: 'Client Fitness Tracker API'
    });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/body-composition', bodyRoutes);
app.use('/api/food-logs', foodRoutes);
app.use('/api/recommendations', recommendationRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/host', hostRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/activity', activityRoutes);
app.use('/api/tasks', taskRoutes);

// Error handler
app.use((err, req, res, next) => {
    console.error(err);

    res.status(err.status || 500).json({
        message: err.message || 'Server error'
    });
});

// Server startup
const PORT = process.env.PORT || 5000;

mongoose.connect(
    process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/client_fitness_tracker'
)
.then(() => {
    app.listen(PORT, () => {
        console.log(`API running on ${PORT}`);
    });
})
.catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
});
