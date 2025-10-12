import diagnoseData from '../../data/diagnoses.js';
import { Diagnosis } from '../types.js';

const diagnoses: Diagnosis[] = diagnoseData;


const getDiagnoses = (): Diagnosis[] => {
  return diagnoses;
};

const addDiagnose = () => {
  return null;
};

export default {
  getDiagnoses,
  addDiagnose
};