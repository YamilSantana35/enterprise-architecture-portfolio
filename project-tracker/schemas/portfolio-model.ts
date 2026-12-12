/**
 * Generalized, publication-safe example.
 * Illustrates portfolio hierarchy and lifecycle semantics only.
 */

export type WorkState =
  | "proposed"
  | "planned"
  | "active"
  | "blocked"
  | "complete"
  | "archived";

export interface PortfolioActivity {
  id: string;
  title: string;
  owner: string;
  priority: "low" | "normal" | "high" | "critical";
  state: WorkState;
  assignedAt: string; // ISO-8601 date
  dueAt?: string;      // ISO-8601 date
  deliverableIds: string[];
}

export interface WorkAlignment {
  id: string;
  activityId: string;
  capabilityId: string;
  rationale: string;
  recordedBy: string;
  recordedAt: string; // ISO-8601 timestamp
}
