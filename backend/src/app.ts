import express from 'express';
import cors from 'cors';
import apiRoutes from './routes';

const app = express();

app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
app.use(express.json());

app.use('/api', apiRoutes);

export default app;
