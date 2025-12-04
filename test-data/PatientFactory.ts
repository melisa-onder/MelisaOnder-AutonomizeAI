import { faker } from "@faker-js/faker";
import type { PatientRecord } from "../utilities/schemaValidator";

// YYYY-MM-DD random dob with true format
function randomDob(): string {
  const date = faker.date.birthdate({ min: 18, max: 90, mode: "age" });
  return date.toISOString().slice(0, 10); // 2025-12-03 - this line shows the format
}

// YYYY-MM-DD random visit date with true format
function randomVisitDate(): string {
  const date = faker.date.recent({ days: 30 });
  return date.toISOString().slice(0, 10);
}

const DIAGNOSIS_CODES = ["I10", "E11.9", "J45.909", "K21.9"];

function randomDiagnosisCode(): string {
  return faker.helpers.arrayElement(DIAGNOSIS_CODES);
}

export function buildFakePatientRecord(
  overrides: Partial<PatientRecord> = {}
): PatientRecord {
  const base: PatientRecord = {
    patient_id: faker.string.uuid(),
    dob: randomDob(),
    diagnosis_code: randomDiagnosisCode(),
    visit_date: randomVisitDate(),
    provider_name: faker.person.fullName(),
    notes: faker.lorem.sentence(),
    age: faker.number.int({ min: 18, max: 90 }),
  };

  return { ...base, ...overrides };
}
