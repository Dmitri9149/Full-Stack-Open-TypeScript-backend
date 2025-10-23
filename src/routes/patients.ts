import express , { Request, Response, NextFunction } from 'express';
import patientService from '../servises/patientService.js';
import { NonSensitivePatientEntry } from '../types.js';
//import { toNewPatientEntry } from '../utils.js';
import { NewEntrySchema, toEntry } from '../utils.js';

import { z } from 'zod';
import { NewPatientEntry, Patient } from '../types.js';


const router = express.Router();

router.get('/', (_req, res: Response<NonSensitivePatientEntry[]>) => {
  res.send(patientService.getNonSensitivePatientEntries());
});

router.get('/:id', (req, res) => {
  const id = req.params.id;
  const patient = patientService.findById(id);

  if (patient) {
    res.send(patient);
  } else {
    res.sendStatus(404);
  }
});

const newPatientParser = (req: Request, _res: Response, next: NextFunction) => { 
  try {
    NewEntrySchema.parse(req.body);
    console.log(req.body);
    next();
  } catch (error: unknown) {
    next(error);
  }
};

const errorMiddleware = (error: unknown, _req: Request, res: Response, next: NextFunction) => { 
  if (error instanceof z.ZodError) {
    res.status(400).send({ error: error.issues });
  } else {
    next(error);
  }
};

router.post('/', newPatientParser, (req: Request<unknown, unknown, NewPatientEntry>, res: Response<Patient>) => {
  const addedEntry = patientService.addPatient(req.body);
  res.json(addedEntry);
});

router.post('/:id/entries', (req, res) => {
  try {
    const id = req.params.id;
    const newEntry = toEntry(req.body);
    const patient = patientService.addEntry(id, newEntry);
    if (patient) {
      res.json(patient);
    }
    else {
      res.status(404).send({Error: "patient not found"});
    }
  } catch(error) {
    if (error instanceof Error) {
      res.status(400).send({Error: `${error.message}`});
    }
    else {
      res.status(400).send({Error: "unknown error"});
    }
  }
});

router.use(errorMiddleware);

export default router;