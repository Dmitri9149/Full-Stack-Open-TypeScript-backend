import express from 'express';
import { Response } from 'express';
import dignoseService from '../servises/diagnoseService.js';
import { Diagnosis } from '../types.js';

const router = express.Router();

router.get('/', (_req, res: Response<Diagnosis[]>) => {
  res.send(dignoseService.getDiagnoses());
});

router.post('/', (_req, res) => {
  res.send('Saving a diagnose!');
});

export default router;