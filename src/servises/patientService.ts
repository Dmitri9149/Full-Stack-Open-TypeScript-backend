import { v1 as uuid } from 'uuid';

import patientData from '../../data/patients.js';
import { NonSensitivePatientEntry, NewPatientEntry, Patient, EntryWithoutId } from '../types.js';

const patients: Patient[] = patientData;

const getPatients = (): Patient[] => {
  return patients;
};

const getNonSensitivePatientEntries = (): NonSensitivePatientEntry[] => {
  return patients.map(({ id, dateOfBirth, name, occupation, gender }) => ({
    id,
    name,
    dateOfBirth,
    gender,
    occupation
  }));
};

const addPatient = ( entry: NewPatientEntry ): Patient => {
  const newPatientEntry = {
    id: uuid(),
    ...entry
  };

  patients.push(newPatientEntry);
  return newPatientEntry;
};

const addEntry = ( id:string, entry: EntryWithoutId ): Patient | undefined=> {
  const newEntry = {
    id: uuid(),
    ...entry
  };
  const patient = patientData.find(patient => patient.id === id);
  patient?.entries.push(newEntry);
  return patient;
};

const findById = (id: string): Patient | undefined => {
  const entry = patients.find(d => d.id === id);
    return entry;
};

export default {
  getPatients,
  getNonSensitivePatientEntries,
  addPatient,
  findById,
  addEntry
};