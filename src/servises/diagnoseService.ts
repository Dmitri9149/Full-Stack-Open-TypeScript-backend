import diagnoseData from '../../data/diagnoses.json' with {type: "json"};

const getDiagnoses = () => {
  return diagnoseData;
};

const addDiagnose = () => {
  return null;
};

export default {
  getDiagnoses,
  addDiagnose
};