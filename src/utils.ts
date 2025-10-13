import { NewPatientEntry, Gender } from './types.js';

export const toNewPatientEntry = (object: unknown): NewPatientEntry => {
  if ( !object || typeof object !== 'object' ) {
    throw new Error('Incorrect or missing data');
  }
  if ('name' in object && 'dateOfBirth' in object && 'ssn' in object && 'gender' 
    in object && 'occupation' in object) {
    const newEntry: NewPatientEntry = {
        name: parseTextField(object.name), // fake the return value
        dateOfBirth: parseDate(object.dateOfBirth),
        ssn: parseTextField(object.ssn),
        gender: parseGender(object.gender),
        occupation: parseTextField(object.occupation)
    };
    return newEntry;
  }
  throw new Error('Incorrect data: some fields are missing');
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

const parseGender = (gender: unknown): Gender => {
  if (!gender || !isString(gender) || !isGender(gender)) {
      throw new Error('Incorrect or missing weather: ' + gender);
  }
  return gender;
};

const isGender = (param: string): param is Gender => {
  return Object.values(Gender).map(v => v.toString()).includes(param);
};

