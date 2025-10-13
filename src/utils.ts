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

const isString = (text: unknown): text is string => {
  return typeof text === 'string' || text instanceof String;
};

// suitable for "name" , "occupation", may be "ssn"
const parseTextField = (textField: unknown): string => {
  if (!textField || !isString(textField)) {
    throw new Error('Incorrect or missing text field');
  }

  return textField;
};

const isDate = (date: string): boolean => {
  return Boolean(Date.parse(date));
};

const parseDate = (date: unknown): string => {
  if (!date || !isString(date) || !isDate(date)) {
      throw new Error('Incorrect or missing date: ' + date);
  }
  return date;
};

export default toNewPatientEntry;