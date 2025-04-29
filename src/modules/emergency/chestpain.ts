import { Patient } from "../../fhir/types/hl7-fhir-r4-core/Patient";
import { Observation } from "../../fhir/types/hl7-fhir-r4-core/Observation";
import { Encounter } from "../../fhir/types/hl7-fhir-r4-core/Encounter";
import { MedicationStatement } from "../../fhir/types/hl7-fhir-r4-core/MedicationStatement";
import { encounter, observation, concept, quantity, referenceRange } from "../../generators";


export const troponinDistribution = {type: 'normal', mean: 20, std: 0.1, unit: 'ng/L'}

export function troponin(config: any, patient: Patient, value?: number): Observation {
    return observation(config, patient, {
        code: concept('http://loinc.org', '10839-9', 'Troponin'),
        referenceRange: [
            referenceRange(0, 100, 'ng/L'),
        ],
        valueQuantity: quantity(value || 100, 'ng/L'),
    });
}

export function ECG(config: any, patient: Patient): Observation {
    return observation(config, patient, {
        code: concept('http://loinc.org', '10839-9', 'ECG'),
        valueQuantity: quantity(0.01, 'ng/L'),
    });
}

export function chestPainEncounter(config: any, patient: Patient): Encounter {
    return encounter(config, patient, {
        status: 'finished',
    });
}

function tick(config: any, values: number[], unit: string): void {
    config.currentTime = config.currentTime + values[0];
}

interface Context {
    patient?: Patient;
    encounter?: Encounter;
    ekg?: Observation;
    bloodPressure?: Observation[];
    oxygenSaturation?: Observation[];
    troponin?: Observation[];
    medication?: MedicationStatement[];
}

function startEncounter(context: Context): void {
    context.encounter = chestPainEncounter(config, context.patient);
}

function makeAssessment(context: Context): void {

}

function makeBloodPressure(context: Context): void {

}

function makeOxygenSaturation(context: Context): void {

}

function makeECG(context: Context): void {

}

function makeTroponin(context: Context): void {

}

function generateConditions(config: any, context: Context): void {
    // here we have to generate a set of conditions based 
    // on probability for age, gender and race
    // We identified 11 eligible studies comprising about 6500 patients.
    // The overall risk of bias was rated as low in 6 studies comprising about 3900 patients.
    // The relative frequencies of different conditions as the underlying etiologies of chest pain reported by these studies ranged from 24.5
    // to 49.8% (chest wall syndrome), 13.8 to 16.1% (cardiovascular diseases),
    // 6.6 to 11.2% (stable coronary heart disease), 1.5 to 3.6%
    // (acute coronary syndrome/myocardial infarction), 
    // 10.3 to 18.2% (respiratory diseases), 
    // 9.5 to 18.2% (psychogenic etiologies), 
    // 5.6 to 9.7% (gastrointestinal disorders),
    //  and 6.0 to 7.1% (esophageal disorders).

}

export function generate(config: any, patient: Patient): Context {
  let context: Context = { patient: patient }
  generateConditions(config, context);
  startEncounter(context);
  makeAssessment(context);
  makeBloodPressure(context);
  makeOxygenSaturation(context);
  makeECG(context);
  makeTroponin(context);
  return context;
}

//   const results: any[] = []
//   const enc = chestPainEncounter(config, patient);
//   results.push(enc);
//   tick(config, [10,15], 'min')
//   const ekg = ECG(config, patient);
//   results.push(ekg);
//   tick(config, [10,15], 'min')
//   const trop = troponin(config, patient);
//   results.push(trop);
//   tick(config, [10,15], 'min')
//   if (trop.valueQuantity?.value && trop.valueQuantity.value > 100) {
//     tick(config, [1,2], 'h')
//     const trop2 = troponin(config, patient, 100);
//     results.push(trop2);
//   }


const results =  generate({}, {resourceType: 'Patient', id: '123'});
console.log(JSON.stringify(results, null, 2));