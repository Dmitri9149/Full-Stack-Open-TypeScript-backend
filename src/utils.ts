import { NewPatientEntry, Gender, HealthCheckRating } from './types.js';
import { z } from 'zod';

export const CodeSchema = z.string();

export const DiagnosisSchema = z.object({
  code: CodeSchema,
  name: z.string(),
  latin: z.string().optional()
})

export const BaseEntrySchema = z.object({
    id: z.string(),
    description: z.string(),
    date: z.string(),
    specialist: z.string(),
    diagnosisCodes: z.array(z.string()).optional()
});

export const HealthCheckRatingSchema = z.enum(HealthCheckRating);

export const HealthCheckEntrySchema  = z.object({
  id: z.string(),
  description: z.string(),
  date: z.string(),
  specialist: z.string(),
  diagnosisCodes: z.array(z.string()).optional(),
  type: z.string("HealthCheck"),
  healthCheckRating: HealthCheckRatingSchema,
})

export const DischargeSchema = z.object({
  date: z.string(),
  criteria: z.string()
})

export const SickLeaveSchema = z.object({
  startDate: z.string(),
  endDate: z.string()
})


export const OccupationalHealthcareEntrySchema = z.object({
  id: z.string(),
  description: z.string(),
  date: z.string(),
  specialist: z.string(),
  diagnosisCodes: z.array(z.string()).optional(),
  type: z.string("OccupationalHealthcare"),
  employerName: z.string(),
  sickLeave: SickLeaveSchema.optional()
});

export const HospitalEntrySchema = z.object ({
  id: z.string(),
  description: z.string(),
  date: z.string(),
  specialist: z.string(),
  diagnosisCodes: z.array(z.string()).optional(),
  type: z.string("Hospital"),
  discharge: DischargeSchema
});

export const EntryInfoSchema = z.union([HospitalEntrySchema, 
  OccupationalHealthcareEntrySchema, HealthCheckEntrySchema])

export const NewEntrySchema = z.object({
  gender: z.enum(Gender),
  name: z.string(),
  dateOfBirth: z.string().date(),
  occupation: z.string(),
  ssn: z.string(),
  entries: z.array(EntryInfoSchema),
});

export const toNewPatientEntry = (object: unknown): NewPatientEntry => {
  return NewEntrySchema.parse(object);
};


