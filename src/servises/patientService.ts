import patientData from '../../data/patients.js';
import { Patient } from '../types.js';

const patients: Patient[] = patientData;


const getPatients = () => {
  return patients;
};

const addPatient = () => {
  return null;
};

export default {
  getPatients,
  addPatient
};