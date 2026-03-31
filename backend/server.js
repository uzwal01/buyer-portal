import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import cors from 'cors';

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import favouriteRoutes from './routes/favouriteRoutes.js';
import propertyRoutes from './routes/propertyRoutes.js';


dotenv.config();

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

connectDB();

app.use('/api/auth', authRoutes);

app.use('/api/users', userRoutes);

app.use('/api/favourites', favouriteRoutes);

app.use('/api/properties', propertyRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});

