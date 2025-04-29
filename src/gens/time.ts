import moment from 'moment';
// Function to generate a random date of birth for someone 50-60 years old
export function generateRandomBirthDate(startAge: number, endAge: number): string {
  const currentDate = moment();
  const minYear = currentDate.year() - endAge;
  const maxYear = currentDate.year() - startAge;
  const year = Math.floor(Math.random() * (maxYear - minYear + 1)) + minYear;
  const month = Math.floor(Math.random() * 12);
  const day = Math.floor(Math.random() * 28) + 1;
  return moment({ year, month, day }).format('YYYY-MM-DD');
}