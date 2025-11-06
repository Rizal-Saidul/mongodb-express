import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import connectDB from './db/db.mjs';
import userRoutes from './routes/users.routes.mjs';
import errorHandler from './middleware/errorHanlder.js';

const app = express();
dotenv.config();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/users', userRoutes);

// Base route
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to User Management API' });
});

// Error Handler
app.use(errorHandler);

const port = process.env.PORT || 7000;

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});