import express from 'express';
import dignoseService from '../servises/diagnoseService.js';

const router = express.Router();

router.get('/', (_req, res) => {
  res.send(dignoseService.getDiagnoses());
});

router.post('/', (_req, res) => {
  res.send('Saving a diagnose!');
});

export default router;