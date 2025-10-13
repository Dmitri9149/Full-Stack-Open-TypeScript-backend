import express from 'express';
import { Response } from 'express';
import patientService from '../servises/patientService.js';
import { NonSensitivePatientEntry } from '../types.js';


const router = express.Router();

router.get('/', (_req, res: Response<NonSensitivePatientEntry[]>) => {
  res.send(patientService.getNonSensitivePatientEntries());
});

router.post('/', (_req, res) => {
  res.send('Saving a patient data!');
});

export default router;