import { faker } from "@faker-js/faker";

export function generateRandomGender(): 'male' | 'female' {
  return faker.person.sex() as 'male' | 'female';
}