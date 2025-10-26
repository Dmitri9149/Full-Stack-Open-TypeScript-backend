import { NewPatientEntry, Gender, HealthCheckRating, EntryWithoutId } from './types.js';
import { z } from 'zod';

export const CodeSchema = z.string();

export const DiagnosisSchema = z.object({
  code: CodeSchema,
  name: z.string(),
  latin: z.string().optional()
});

export const BaseEntrySchema = z.object({
    id: z.string(),
    description: z.string(),
    date: z.string().date(),
    specialist: z.string(),
    diagnosisCodes: z.array(CodeSchema).optional()
});

export const HealthCheckRatingSchema = z.enum(HealthCheckRating);

export const HealthCheckEntrySchema  = BaseEntrySchema.extend({
  type: z.literal("HealthCheck"),
  healthCheckRating: HealthCheckRatingSchema,
});

export const DischargeSchema = z.object({
  date: z.string().date(),
  criteria: z.string()
});

export const SickLeaveSchema = z.object({
  startDate: z.string().date(),
  endDate: z.string().date()
});


export const OccupationalHealthcareEntrySchema = BaseEntrySchema.extend({
  type: z.literal("OccupationalHealthcare"),
  employerName: z.string(),
  sickLeave: SickLeaveSchema.optional()
});

export const HospitalEntrySchema = BaseEntrySchema.extend ({
  type: z.literal("Hospital"),
  discharge: DischargeSchema
});

export const EntryInfoSchema = z.union([HospitalEntrySchema, 
  OccupationalHealthcareEntrySchema, HealthCheckEntrySchema]);

export const EntryInfoSchemaWithoutId = z.union(
  [
    HospitalEntrySchema.omit({id: true}),
    OccupationalHealthcareEntrySchema.omit({id:true}),
    HealthCheckEntrySchema.omit({id:true})
   ]
);

export const NewEntrySchema = z.object({
  gender: z.enum(Gender),
  name: z.string(),
  dateOfBirth: z.string().date(),
  occupation: z.string(),
  ssn: z.string(),
  entries: z.array(EntryInfoSchema).optional(),
});

export const toNewPatientEntry = (object: unknown): NewPatientEntry => {
  return NewEntrySchema.parse(object);
};

export const toEntry = (object: unknown): EntryWithoutId => {
  return EntryInfoSchemaWithoutId.parse(object);
};


