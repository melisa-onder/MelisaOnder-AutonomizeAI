export type PatientRecord = {
  patient_id: string;
  age: number | null;
  dob: string; // YYYY-MM-DD
  diagnosis_code: string;
  visit_date: string;
  provider_name: string;
  notes: string;
};

export function validatePatientSchema(record: any): string[] {
  const errors: string[] = [];
  const requiredFields = [
    "patient_id",
    "dob",
    "diagnosis_code",
    "visit_date",
    "provider_name",
  ];

  for (const field of requiredFields) {
    if (!record[field]) {
      errors.push(`Missing required field: ${field}`);
    }
  }

  const dateFields = ["dob", "visit_date"];
  for (const field of dateFields) {
    if (record[field] && !/^\d{4}-\d{2}-\d{2}$/.test(record[field])) {
      errors.push(`Invalid date format for ${field}. Expected YYYY-MM-DD.`);
    }
  }

  if (record.age !== undefined && record.age !== null) {
    if (typeof record.age !== "number") {
      errors.push("Invalid type for age. Expected number.");
    }
  }

  return errors;
}
