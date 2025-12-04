import { test, expect } from "@playwright/test";
import { buildFakePatientRecord } from "../test-data/PatientFactory";
import {
  type PatientRecord,
  validatePatientSchema,
} from "../utilities/schemaValidator";

test.describe("Agent Integration - Schema Validation", () => {

  test("valid patient record passes schema validation @AI-001", async () => {
    const record: PatientRecord = buildFakePatientRecord();
    const errors = validatePatientSchema(record);
    expect(errors).toHaveLength(0);
  });

  test("missing required fields are reported @AI-002", async () => {
    const record = buildFakePatientRecord({
      patient_id: "",
      provider_name: "",
    });
    const errors = validatePatientSchema(record);
    expect(errors).toContain("Missing required field: patient_id");
    expect(errors).toContain("Missing required field: provider_name");
  });

  test("invalid date formats are reported @AI-003", async () => {
    const record = buildFakePatientRecord({
      dob: "12/04/1985",
      visit_date: "2025/12/01",
    });
    const errors = validatePatientSchema(record);
    expect(errors).toContain(
      "Invalid date format for dob. Expected YYYY-MM-DD."
    );
    expect(errors).toContain(
      "Invalid date format for visit_date. Expected YYYY-MM-DD."
    );
  });

  test("multiple fake records still match schema @AI-004", async () => {
    const records: PatientRecord[] = Array.from({ length: 10 }).map(() =>
      buildFakePatientRecord()
    );
    for (const record of records) {
      const errors = validatePatientSchema(record);
      expect(errors).toHaveLength(0);
    }
  });

  test("invalid age type is reported @AI-005", async () => {
    const record: any = buildFakePatientRecord();
    record.age = "thirty";
    const errors = validatePatientSchema(record as PatientRecord);
    expect(errors).toContain("Invalid type for age. Expected number.");
  });
});
