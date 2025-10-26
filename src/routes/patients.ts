import express , { Request, Response, NextFunction } from 'express';
import patientService from '../servises/patientService.js';
import { NonSensitivePatientEntry, EntryWithoutId } from '../types.js';
import { NewEntrySchema, EntryInfoSchemaWithoutId } from '../utils.js';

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
    next();
  } catch (error: unknown) {
    next(error);
  }
};

router.post('/', newPatientParser, (req: Request<unknown, unknown, NewPatientEntry>, res: Response<Patient>) => {
  const addedEntry = patientService.addPatient(req.body);
  res.json(addedEntry);
});

const idParser = (req: Request, _res: Response, next: NextFunction) => { 
  try {
    const maybeId = req.params.id;
    if (typeof maybeId === 'string') {
       next(); 
    } else { throw Error("Invalid id");}; 
  } catch (error: unknown) {
    next(error);
  }; 
};

const newEntryParser = (req: Request, _res: Response, next: NextFunction) => { 
  try {
    EntryInfoSchemaWithoutId.parse(req.body);
    next();
  } catch (error: unknown) {
    next(error);
  };
};

router.post('/:id/entries', idParser, newEntryParser, (req: Request< {id: string}, unknown, EntryWithoutId>, res: Response<Patient>) => {
    const id = req.params.id;
    const addedEntry = patientService.addEntry(id , req.body);
    res.json(addedEntry);
});

const errorMiddleware = (error: unknown, _req: Request, res: Response, next: NextFunction) => { 
  if (error instanceof z.ZodError) {
    res.status(400).send({ error: error.issues });
  } else {
    next(error);
  }
};

router.use(errorMiddleware);

export default router;