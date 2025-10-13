import express from 'express';
import { Request } from "express";
import cors from "cors";

import diagnoseRouter from './routes/diagnoses.js';
import patientRouter from './routes/patients.js';

const app = express();
app.use(express.json());
app.use(cors<Request>());

const PORT = process.env.PORT || 3001;

app.get('/api/ping', (_req, res) => {
  console.log('someone pinged here');
  res.send('pong');
});

app.use('/api/diagnoses', diagnoseRouter);
app.use('/api/patients', patientRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});