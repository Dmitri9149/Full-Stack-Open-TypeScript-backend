import { NewPatientEntry, Gender } from './types.js';
import { z } from 'zod';

export const NewEntrySchema = z.object({
  gender: z.enum(Gender),
  name: z.string(),
  dateOfBirth: z.string().date(),
  occupation: z.string(),
  ssn: z.string()
});

export const toNewPatientEntry = (object: unknown): NewPatientEntry => {
  return NewEntrySchema.parse(object);
};

