const express = require('express');
require('dotenv').config();
const connectDB = require('./config/dbConnection');
const authRoutes = require('./routes/authRoutes');


const { protect } = require('./middleware/authMiddleware');


const app = express();
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);



const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
