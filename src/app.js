import express from 'express';
import movieRoutes from './routes/movieRoute.js';
import cors from "cors";

const app= express();
app.use(cors())
app.use(express.json());
app.use("/api/movies",movieRoutes);

export default app;