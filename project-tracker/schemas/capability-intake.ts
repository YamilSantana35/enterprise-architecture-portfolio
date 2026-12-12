/**
 * Generalized, publication-safe example.
 * No platform identifiers, endpoints, or proprietary rules are included.
 */

export type IntakeStatus =
  | "draft"
  | "submitted"
  | "in_review"
  | "approved"
  | "denied"
  | "deferred";

export interface CapabilityIntake {
  id: string;
  title: string;
  businessNeed: string;
  desiredOutcome: string;
  sponsor: string;
  accountableOwner: string;
  affectedUsers: string[];
  dependencies: string[];
  targetDate?: string;
  status: IntakeStatus;
  submittedAt?: string;
}
