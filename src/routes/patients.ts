import express from 'express';
import patientService from '../servises/patientService.js';

const router = express.Router();

router.get('/', (_req, res) => {
  res.send(patientService.getNonSensitivePatientEntries());
});

router.post('/', (_req, res) => {
  res.send('Saving a patient data!');
});

export default router;