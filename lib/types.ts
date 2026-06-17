export type Role = "citizen" | "staff" | "branch-manager" | "system-admin";

export type ServiceSlug =
  | "smart-id-card"
  | "passport"
  | "birth-certificate"
  | "marriage-certificate";

export type TicketStatus =
  | "waiting"
  | "arrived"
  | "being-served"
  | "completed"
  | "no-show"
  | "transferred";

export type AppointmentStatus = "booked" | "rescheduled" | "cancelled" | "completed";

export interface UserProfile {
  id: string;
  displayName: string;
  email: string;
  role: Role;
  branchId?: string;
}

export interface Branch {
  id: string;
  name: string;
  city: string;
  province: string;
  isQueuePaused: boolean;
  openingHours: string;
}

export interface ServiceType {
  id: ServiceSlug;
  name: string;
  durationMinutes: number;
  requiredDocuments: string[];
  isActive: boolean;
}

export interface Appointment {
  id: string;
  citizenId: string;
  branchId: string;
  serviceId: ServiceSlug;
  dateTime: string;
  status: AppointmentStatus;
}

export interface Ticket {
  id: string;
  queueNumber: string;
  citizenId: string;
  citizenName: string;
  branchId: string;
  serviceId: ServiceSlug;
  status: TicketStatus;
  position: number;
  estimatedWaitMinutes: number;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  body: string;
  channel: "push" | "email";
  createdAt: string;
  read: boolean;
}

export interface DocumentRecord {
  id: string;
  citizenId: string;
  ticketId?: string;
  appointmentId?: string;
  fileName: string;
  fileType: "pdf" | "image";
  status: "pending" | "verified" | "rejected";
  uploadedAt: string;
}

export interface StaffNote {
  id: string;
  ticketId: string;
  staffId: string;
  note: string;
  createdAt: string;
}

export interface BranchMetrics {
  peopleServedToday: number;
  averageWaitMinutes: number;
  noShowRate: number;
  queueLength: number;
  serviceCompletionRate: number;
}

export interface TrafficPoint {
  label: string;
  smartId: number;
  passport: number;
  certificates: number;
}
