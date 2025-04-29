import { Patient } from './fhir/types/hl7-fhir-r4-core/Patient';
import { Encounter } from './fhir/types/hl7-fhir-r4-core/Encounter';
import { Condition } from './fhir/types/hl7-fhir-r4-core/Condition';
import { Coding } from './fhir/types/hl7-fhir-r4-core/Coding';
import { generateRandomBirthDate } from './gens/time';
import { generateRandomName } from './gens/names';
import { generateRandomGender } from './gens/gender';
import { random } from './utils';

function generatePatient(_config: any, id: number): Patient {
  const gender = generateRandomGender();
  const patient: Patient = {
    resourceType: 'Patient',
    id: id.toString(),
    name: [generateRandomName(gender)], 
    birthDate: generateRandomBirthDate(50, 60),
    gender: gender,
  };
  return patient;
}

function generateEncounter(_config: any, patient: Patient, idx: number): Encounter {
  const encounter: Encounter = {
    resourceType: 'Encounter',
    id: patient.id + '-' + idx,
    status: 'finished',  
    subject: {
      reference: `Patient/${patient.id}`,
    },
    class: {
      code: 'AMB',
      system: 'http://terminology.hl7.org/CodeSystem/v3-ActCode',   
    },
    period: {
      start: new Date().toISOString(),
      end: new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString(),
    },
  };
  return encounter;
}

export function generateSimple(config: any) {
    const patient = generatePatient(config, 1);
    console.log('Patient', patient);
    random(1, 5, (idx) => {
        const encounter = generateEncounter(config, patient, idx);
        console.log('Encounter', encounter);
    });
}

function randomItem(items: any[]) {
    return items[Math.floor(Math.random() * items.length)];
}

const chestPainCodes: Coding[] = [
   {system: 'icd-10', code: 'R07.9',  display: 'Chest pain, unspecified'},
   {system: 'icd-10', code: 'R07.89', display: 'Other chest pain'},
   {system: 'icd-10', code: 'R07.82', display: 'Intercostal pain'},
   {system: 'icd-10', code: 'R07.81', display: 'Pleurodynia'},
   {system: 'icd-10', code: 'R07.2',  display: 'Precordial pain'},
   {system: 'icd-10', code: 'R07.1',  display: 'Chest pain on breathing (pleuritic pain)'},
   {system: 'icd-10', code: 'R07.0',  display: 'Pain in throat and chest'},
];

function generateCondition(_config: any, patient: Patient, problem: Coding) {
    const condition: Condition = {  
        resourceType: 'Condition',
        id: patient.id + '-cp',
        code: { coding: [problem] },
        subject: {
            reference: `Patient/${patient.id}`,
        },
        verificationStatus: {
            coding: [{
                code: 'confirmed',
                display: 'Confirmed',
            }],
        },
        clinicalStatus: {
            coding: [{
                code: 'active',
                display: 'Active',
            }],
        }
    };
    return condition;
}

function chestPainEpisode(_config: any, patient: Patient) {
    const problem: Coding = randomItem(chestPainCodes);
    const condition = generateCondition(_config, patient, problem);
    console.log('Condition', JSON.stringify(condition, null, 2));
}

function main() {
    const config = { total: 10 };
    // generateSimple(config);
    chestPainEpisode(config, generatePatient(config, 1));
}

const timeline = [
    {type: 'Encounter',   name: 'Chest pain', status: 'started'},
    {type: 'Condition',   name: 'Chest pain'},
    {type: 'Observation', name: 'Heart rate'},
    {type: 'Observation', name: 'Blood pressure'},
    {type: 'Observation', name: 'Respiratory rate'},
    {type: 'Observation', name: 'Body temperature'},
    {type: 'Observation', name: 'Pain severity'},
    {type: 'Observation', name: 'Pain location'},
    {type: 'Observation', name: 'Pain intensity'},
    {type: 'Procedure',   name: 'ECG'},
    {type: 'Observation', name: 'troponin'},
    {type: 'Observation', name: 'blood panel'},
    {type: 'Encounter',   name: 'Chest pain', status: 'finished'},
]

main();