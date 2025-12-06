import express, { Application, Request, Response } from "express";
import cors from 'cors';
import routes from './routes'
import { errorHandler } from "./middlewares/error.middleware";
const app: Application = express()

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: 'Task manager API is running? Alhamdulillah',
    });
});

// API Routes
app.use('/api/v1', routes);

// Error Handler (must be last)
app.use(errorHandler);

export default app;