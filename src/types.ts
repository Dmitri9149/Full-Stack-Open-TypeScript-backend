import { z } from 'zod';
import { NewEntrySchema } from './utils.js';

export interface Diagnosis {
  code: string;
  name: string;
  latin?: string;
}

export interface Patient {
  id: string;
  name: string;
  dateOfBirth: string;
  ssn: string;
  gender: Gender;
  occupation: string;
}

//export type NewPatientEntry = Omit<Patient, 'id'>;

export type NewPatientEntry = z.infer<typeof NewEntrySchema>;

export type NonSensitivePatientEntry = Omit<Patient, 'ssn'>;

export enum Gender { 
  Male = 'male', Female = 'female', Other = 'other' 
};