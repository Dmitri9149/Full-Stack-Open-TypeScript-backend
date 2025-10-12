import diagnoseData from '../../data/diagnoses_a.js';
import { Diagnosis } from '../types.js';

const diagnoses: Diagnosis[] = diagnoseData;


const getDiagnoses = () => {
  return diagnoses;
};

const addDiagnose = () => {
  return null;
};

export default {
  getDiagnoses,
  addDiagnose
};