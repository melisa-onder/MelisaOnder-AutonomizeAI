import { test, expect } from "@playwright/test";
import { buildFakePatientRecord } from "../test-data/PatientFactory";
import {
  type PatientRecord,
  validatePatientSchema,
} from "../utilities/schemaValidator";
import {
  type ModelPrediction,
  validateModelResponse,
} from "../utilities/modelValidator";

// Fake risk model for testing
async function fakeRiskModel(record: PatientRecord): Promise<ModelPrediction> {
  return {
    risk_score: Math.random(),
    risk_level: "HIGH",
    explanation: "Synthetic risk prediction for demo purposes.",
  };
}

test.describe("Model Integration - Input & Output Validation", () => {

  test("valid record → model → valid prediction @MI-001", async () => {
    const record: PatientRecord = buildFakePatientRecord();
    const inputErrors = validatePatientSchema(record);
    expect(inputErrors).toHaveLength(0);

    const prediction = await fakeRiskModel(record);
    const outputErrors = validateModelResponse(prediction);
    expect(outputErrors).toHaveLength(0);
  });

  test("invalid record is not sent to model @MI-002", async () => {
    const invalidRecord = buildFakePatientRecord({
      dob: "1985/04/12",
      patient_id: "",
    });
    const inputErrors = validatePatientSchema(invalidRecord);
    expect(inputErrors.length).toBeGreaterThan(0);
  });

  test("invalid model response is detected @MI-003", async () => {
    const record: PatientRecord = buildFakePatientRecord();
    const inputErrors = validatePatientSchema(record);
    expect(inputErrors).toHaveLength(0);

    const badPrediction: any = {
      risk_score: "0.9",
      explanation: "",
    };
    const outputErrors = validateModelResponse(badPrediction);
    expect(outputErrors.length).toBeGreaterThan(0);
    expect(outputErrors).toContain("risk_score must be a number.");
  });

  test("full flow: agent → schema validation → model → response validation @MI-004", async () => {
    const extractedRecord: PatientRecord = buildFakePatientRecord();
    const inputErrors = validatePatientSchema(extractedRecord);
    expect(inputErrors).toHaveLength(0);

    const prediction = await fakeRiskModel(extractedRecord);
    const outputErrors = validateModelResponse(prediction);
    expect(outputErrors).toHaveLength(0);
  });
  
});
