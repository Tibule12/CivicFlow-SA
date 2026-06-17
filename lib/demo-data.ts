import type {
  Appointment,
  Branch,
  BranchMetrics,
  DocumentRecord,
  NotificationItem,
  ServiceType,
  StaffNote,
  Ticket,
  TrafficPoint,
  UserProfile,
} from "@/lib/types";

export const currentUser: UserProfile = {
  id: "user-citizen-001",
  displayName: "Naledi Mokoena",
  email: "naledi@example.com",
  role: "citizen",
  branchId: "branch-cape-town",
};

export const branches: Branch[] = [
  {
    id: "branch-cape-town",
    name: "Cape Town Civic Centre",
    city: "Cape Town",
    province: "Western Cape",
    isQueuePaused: false,
    openingHours: "08:00 - 15:30",
  },
  {
    id: "branch-jhb-central",
    name: "Johannesburg Central",
    city: "Johannesburg",
    province: "Gauteng",
    isQueuePaused: false,
    openingHours: "08:00 - 15:30",
  },
  {
    id: "branch-durban",
    name: "Durban Metro",
    city: "Durban",
    province: "KwaZulu-Natal",
    isQueuePaused: true,
    openingHours: "08:00 - 15:00",
  },
];

export const services: ServiceType[] = [
  {
    id: "smart-id-card",
    name: "Smart ID Card",
    durationMinutes: 18,
    requiredDocuments: ["Proof of identity", "Proof of address"],
    isActive: true,
  },
  {
    id: "passport",
    name: "Passport",
    durationMinutes: 25,
    requiredDocuments: ["ID document", "Passport photos", "Proof of payment"],
    isActive: true,
  },
  {
    id: "birth-certificate",
    name: "Birth Certificate",
    durationMinutes: 15,
    requiredDocuments: ["Parent ID", "Birth registration form"],
    isActive: true,
  },
  {
    id: "marriage-certificate",
    name: "Marriage Certificate",
    durationMinutes: 16,
    requiredDocuments: ["Applicant ID", "Marriage register reference"],
    isActive: true,
  },
];

export const tickets: Ticket[] = [
  {
    id: "ticket-001",
    queueNumber: "CT-034",
    citizenId: currentUser.id,
    citizenName: currentUser.displayName,
    branchId: "branch-cape-town",
    serviceId: "smart-id-card",
    status: "waiting",
    position: 7,
    estimatedWaitMinutes: 42,
    createdAt: "2026-06-16T08:20:00+02:00",
  },
  {
    id: "ticket-002",
    queueNumber: "CT-028",
    citizenId: "user-002",
    citizenName: "Aisha Daniels",
    branchId: "branch-cape-town",
    serviceId: "passport",
    status: "arrived",
    position: 1,
    estimatedWaitMinutes: 6,
    createdAt: "2026-06-16T07:56:00+02:00",
  },
  {
    id: "ticket-003",
    queueNumber: "CT-029",
    citizenId: "user-003",
    citizenName: "Thabo Nkosi",
    branchId: "branch-cape-town",
    serviceId: "birth-certificate",
    status: "being-served",
    position: 0,
    estimatedWaitMinutes: 0,
    createdAt: "2026-06-16T08:01:00+02:00",
  },
  {
    id: "ticket-004",
    queueNumber: "CT-030",
    citizenId: "user-004",
    citizenName: "Priya Naidoo",
    branchId: "branch-cape-town",
    serviceId: "marriage-certificate",
    status: "waiting",
    position: 2,
    estimatedWaitMinutes: 13,
    createdAt: "2026-06-16T08:05:00+02:00",
  },
  {
    id: "ticket-005",
    queueNumber: "CT-031",
    citizenId: "user-005",
    citizenName: "Michael Adams",
    branchId: "branch-cape-town",
    serviceId: "smart-id-card",
    status: "waiting",
    position: 3,
    estimatedWaitMinutes: 18,
    createdAt: "2026-06-16T08:09:00+02:00",
  },
];

export const appointments: Appointment[] = [
  {
    id: "appt-001",
    citizenId: currentUser.id,
    branchId: "branch-cape-town",
    serviceId: "passport",
    dateTime: "2026-06-18T10:30:00+02:00",
    status: "booked",
  },
  {
    id: "appt-002",
    citizenId: currentUser.id,
    branchId: "branch-cape-town",
    serviceId: "birth-certificate",
    dateTime: "2026-06-24T09:00:00+02:00",
    status: "rescheduled",
  },
];

export const notifications: NotificationItem[] = [
  {
    id: "notif-001",
    userId: currentUser.id,
    title: "Queue position updated",
    body: "You are now 7th in line at Cape Town Civic Centre.",
    channel: "push",
    createdAt: "2026-06-16T08:35:00+02:00",
    read: false,
  },
  {
    id: "notif-002",
    userId: currentUser.id,
    title: "Appointment reminder",
    body: "Passport appointment on 18 June at 10:30.",
    channel: "email",
    createdAt: "2026-06-15T16:00:00+02:00",
    read: true,
  },
];

export const documents: DocumentRecord[] = [
  {
    id: "doc-001",
    citizenId: currentUser.id,
    ticketId: "ticket-001",
    fileName: "proof-of-address.pdf",
    fileType: "pdf",
    status: "verified",
    uploadedAt: "2026-06-15T18:12:00+02:00",
  },
  {
    id: "doc-002",
    citizenId: currentUser.id,
    appointmentId: "appt-001",
    fileName: "passport-photo.jpg",
    fileType: "image",
    status: "pending",
    uploadedAt: "2026-06-16T07:42:00+02:00",
  },
];

export const staffNotes: StaffNote[] = [
  {
    id: "note-001",
    ticketId: "ticket-002",
    staffId: "staff-001",
    note: "Applicant confirmed payment receipt and has original ID.",
    createdAt: "2026-06-16T08:24:00+02:00",
  },
];

export const branchMetrics: BranchMetrics = {
  peopleServedToday: 128,
  averageWaitMinutes: 34,
  noShowRate: 0.08,
  queueLength: 41,
  serviceCompletionRate: 0.91,
};

export const hourlyTraffic: TrafficPoint[] = [
  { label: "08:00", smartId: 14, passport: 9, certificates: 7 },
  { label: "09:00", smartId: 22, passport: 14, certificates: 10 },
  { label: "10:00", smartId: 29, passport: 20, certificates: 13 },
  { label: "11:00", smartId: 24, passport: 18, certificates: 15 },
  { label: "12:00", smartId: 18, passport: 12, certificates: 9 },
  { label: "13:00", smartId: 20, passport: 16, certificates: 11 },
  { label: "14:00", smartId: 16, passport: 10, certificates: 8 },
];

export const dailyTraffic: TrafficPoint[] = [
  { label: "Mon", smartId: 112, passport: 72, certificates: 48 },
  { label: "Tue", smartId: 128, passport: 81, certificates: 55 },
  { label: "Wed", smartId: 119, passport: 69, certificates: 61 },
  { label: "Thu", smartId: 136, passport: 90, certificates: 58 },
  { label: "Fri", smartId: 104, passport: 63, certificates: 44 },
];

export const weeklyTraffic: TrafficPoint[] = [
  { label: "W1", smartId: 580, passport: 344, certificates: 258 },
  { label: "W2", smartId: 624, passport: 381, certificates: 290 },
  { label: "W3", smartId: 598, passport: 360, certificates: 274 },
  { label: "W4", smartId: 652, passport: 411, certificates: 306 },
];

export function getServiceName(serviceId: string) {
  return services.find((service) => service.id === serviceId)?.name ?? serviceId;
}

export function getBranchName(branchId: string) {
  return branches.find((branch) => branch.id === branchId)?.name ?? branchId;
}
