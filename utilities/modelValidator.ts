export type ModelPrediction = {
  risk_score: number;
  risk_level: "LOW" | "MEDIUM" | "HIGH";
  explanation: string;
};

export function validateModelResponse(response: any): string[] {
  const errors: string[] = [];

  if (response == null || typeof response !== "object") {
    errors.push("Response must be an object.");
    return errors;
  }

  if (typeof response.risk_score !== "number") {
    errors.push("risk_score must be a number.");
  }

  if (!["LOW", "MEDIUM", "HIGH"].includes(response.risk_level)) {
    errors.push("risk_level must be one of: LOW, MEDIUM, HIGH.");
  }

  if (
    typeof response.explanation !== "string" ||
    !response.explanation.trim()
  ) {
    errors.push("explanation must be a non-empty string.");
  }

  return errors;
}
