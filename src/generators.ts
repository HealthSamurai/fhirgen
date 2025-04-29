import { Patient } from "./fhir/types/hl7-fhir-r4-core/Patient";
import { Observation } from "./fhir/types/hl7-fhir-r4-core/Observation";
import { Quantity } from "./fhir/types/hl7-fhir-r4-core/Quantity";
import { Encounter } from "./fhir/types/hl7-fhir-r4-core/Encounter";
import { CodeableConcept } from "./fhir/types/hl7-fhir-r4-core/CodeableConcept";
import { Reference } from "./fhir/types/hl7-fhir-r4-core/Reference";
import { DomainResource } from "./fhir/types/hl7-fhir-r4-core/DomainResource";
import { ObservationReferenceRange } from "./fhir/types/hl7-fhir-r4-core/Observation";

export function reference(resource: DomainResource): Reference {
    return {reference: `${resource.resourceType}/${resource.id}`};
}

export function concept(system: string, code: string, display: string): CodeableConcept {
    return {
        coding: [{ system, code, display }],
    }
}

export function quantity(value: number, unit: string): Quantity {
    return { value, code: unit, unit, }
}

export function referenceRange(min: number, max: number, unit: string): ObservationReferenceRange {
    return { low: quantity(min, unit), high: quantity(max, unit) }
}

export function hashToUUID(obj: any): string {
    const str = JSON.stringify(obj, Object.keys(obj).sort());
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32-bit integer
    }
    const hashStr = Math.abs(hash).toString(16).padStart(32, '0');
    return `${hashStr.slice(0,8)}-${hashStr.slice(8,12)}-${hashStr.slice(12,16)}-${hashStr.slice(16,20)}-${hashStr.slice(20)}`;
}

export function withId(obj: any): any {
    const id = hashToUUID(obj);
    return { ...obj, id };
}

export function observation(_config: any, patient: Patient, observation: Observation): Observation {
    let obs: Observation = {
        resourceType: 'Observation',
        status: 'final',
        subject: reference(patient) as Reference<'Patient'>,
        ...observation,
    }
    return withId(obs);
}

export function encounter(_config: any, patient: Patient, encounter: Encounter): Encounter {
    let enc: Encounter =  {
        resourceType: 'Encounter',
        status: 'finished',
        subject: reference(patient) as Reference<'Patient'>,
        ...encounter,
    }
    return withId(enc);
}

const cfg = {}
const obs = observation(cfg, {resourceType: 'Patient', id: '123'}, { code: concept('http://loinc.org', '8867-4', 'Heart rate'), valueQuantity: quantity(70, 'bpm') });
console.log(JSON.stringify(obs, null, 2));


