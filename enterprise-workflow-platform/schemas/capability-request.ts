/**
 * Generalized, publication-safe intake and review contract.
 * Decision history is modeled explicitly for traceability.
 */

export type RequestState =
  | "draft"
  | "submitted"
  | "in_review"
  | "approved"
  | "denied";

export interface CapabilityRequest {
  id: string;
  problemStatement: string;
  affectedUsers: string[];
  desiredDecisionOrAction: string;
  minimumRequirements: string[];
  dataAndSecurityConsiderations: string;
  acceptanceAuthority: string;
  state: RequestState;
  decision?: {
    outcome: "approved" | "denied";
    reviewer: string;
    comment: string;
    decidedAt: string; // ISO-8601 timestamp
  };
}
