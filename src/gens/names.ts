import { HumanName } from "../fhir/types/hl7-fhir-r4-core/HumanName";
import { faker } from "@faker-js/faker";

export function generateRandomName(sex: 'male' | 'female' ): HumanName {
  return {
    use: 'official',
    family: faker.person.lastName(sex),
    given: [faker.person.firstName(sex)],
  };
}
