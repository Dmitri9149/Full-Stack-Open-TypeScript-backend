import { NewPatientEntry } from './types.js';

const toNewPatientEntry = (object: unknown): NewPatientEntry => {
  console.log(object); // now object is no longer unused
  const newEntry: NewPatientEntry = {
      name: 'cloudy', // fake the return value
      dateOfBirth: '2022-1-1',
      ssn: '2022-1-1',
      gender: 'male',
      occupation: 'occupation'
  };

  return newEntry;
};

export default toNewPatientEntry;