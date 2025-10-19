import { NewPatientEntry, Gender } from './types.js';
import { z } from 'zod';

const entryInfoSchema = z.object({
})

export const NewEntrySchema = z.object({
  gender: z.enum(Gender),
  name: z.string(),
  dateOfBirth: z.string().date(),
  occupation: z.string(),
  ssn: z.string(),
  entries: z.array(entryInfoSchema),
});

export const toNewPatientEntry = (object: unknown): NewPatientEntry => {
  return NewEntrySchema.parse(object);
};

