const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');

// Load variables from .env before anything reads process.env.
dotenv.config();

const app = express();

const corsOptions = {
  origin: [process.env.FRONTEND_URL || 'http://localhost:5173', 'https://your-vercel-app.vercel.app'],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use('/users', userRoutes);
app.use('/posts', postRoutes);

// Confirms the process is up.
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'The Data Hub API is running',
  });
});

app.get('/health', (req, res) => {
  const isDatabaseConnected = mongoose.connection.readyState === 1;
  return res
    .status(isDatabaseConnected ? 200 : 503)
    .json({ status: isDatabaseConnected ? 'ok' : 'unavailable' });
});

const PORT = process.env.PORT || 5000;
const HOST = '0.0.0.0';

const startServer = async () => {
  try {
    // Listen only after Atlas accepts the connection.
    try {
      await connectDB();
    } catch (dbError) {
      console.error(`Warning: MongoDB connection failed but starting server anyway: ${dbError.message}`);
    }

    app.listen(PORT, HOST, () => {
      console.log(`Server running on ${HOST}:${PORT}`);
    });
  } catch (error) {
    console.error(`Server failed to start: ${error.message}`);
    process.exit(1);
  }
};

startServer();
