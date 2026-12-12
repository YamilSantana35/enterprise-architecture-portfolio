/**
 * Generalized, publication-safe semantic object example.
 * Location fields are illustrative and contain no real coordinates.
 */

export type ActivityStatus =
  | "draft"
  | "scheduled"
  | "in_progress"
  | "completed"
  | "cancelled";

export interface OperationalActivity {
  id: string;
  title: string;
  category: string;
  responsibleOrganization: string;
  status: ActivityStatus;
  startsAt: string; // ISO-8601 timestamp
  endsAt: string;   // ISO-8601 timestamp
  location?: {
    label: string;
    latitude?: number;
    longitude?: number;
  };
  context?: string;
}
