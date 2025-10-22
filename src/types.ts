import { z } from 'zod';
import { 
  NewEntrySchema, BaseEntrySchema, HealthCheckEntrySchema, OccupationalHealthcareEntrySchema,
  HospitalEntrySchema, EntryInfoSchema,
  DiagnosisSchema

} from './utils.js';

export interface DiagnosisU {
  code: string;
  name: string;
  latin?: string;
}

export type Diagnosis = z.infer<typeof DiagnosisSchema>;

export interface Patient {
  id: string;
  name: string;
  dateOfBirth: string;
  ssn: string;
  gender: Gender;
  occupation: string;
  entries: Entry[];
}

export type NewPatientEntry = z.infer<typeof NewEntrySchema>;

export type NonSensitivePatientEntry = Omit<Patient, 'ssn' | 'entries'>;

export enum Gender { 
  Male = 'male', Female = 'female', Other = 'other' 
};

export type NonSensitivePatient = Omit<Patient, 'ssn' | 'entries'>;

export interface BaseEntryU {
  id: string;
  description: string;
  date: string;
  specialist: string;
  diagnosisCodes?: Array<Diagnosis['code']>;
}

export type BaseEntry = z.infer<typeof BaseEntrySchema>;

export enum HealthCheckRating {
  "Healthy" = 0,
  "LowRisk" = 1,
  "HighRisk" = 2,
  "CriticalRisk" = 3
}

export interface HealthCheckEntryU extends BaseEntryU {
  type: "HealthCheck";
  healthCheckRating: HealthCheckRating;
};

export type HealthCheckEntry = z.infer<typeof HealthCheckEntrySchema>;

export interface Discharge {
  date: string;
  criteria: string;
}

export interface SickLeave {
  startDate: string;
  endDate: string;
}

export interface OccupationalHealthcareEntryU extends BaseEntryU {
  type: "OccupationalHealthcare";
  employerName: string;
  sickLeave?: SickLeave;
}

export type OccupationalHealthcareEntry = z.infer<typeof OccupationalHealthcareEntrySchema>;

export interface HospitalEntryU extends BaseEntryU {
  type: "Hospital";
  discharge: Discharge;
}

export type HospitalEntry = z.infer<typeof HospitalEntrySchema>;

export type EntryU =
  | HospitalEntryU
  | OccupationalHealthcareEntryU
  | HealthCheckEntryU;

export type Entry = z.infer<typeof EntryInfoSchema>;


// Define special omit for unions
type UnionOmit<T, K extends string | number | symbol> = T extends unknown ? Omit<T, K> : never;
// Define Entry without the 'id' property
export type EntryWithoutId = UnionOmit<Entry, 'id'>;
