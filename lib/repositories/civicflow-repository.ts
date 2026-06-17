import {
  appointments,
  branchMetrics,
  branches,
  currentUser,
  dailyTraffic,
  documents,
  hourlyTraffic,
  notifications,
  services,
  staffNotes,
  tickets,
  weeklyTraffic,
} from "@/lib/demo-data";
import type { Role, ServiceSlug, TicketStatus } from "@/lib/types";

export async function getCitizenDashboard(userId = currentUser.id) {
  return {
    user: currentUser,
    activeTickets: tickets.filter((ticket) => ticket.citizenId === userId && ticket.status !== "completed"),
    appointments: appointments.filter((appointment) => appointment.citizenId === userId),
    documents: documents.filter((document) => document.citizenId === userId),
    notifications: notifications.filter((notification) => notification.userId === userId),
    branches,
    services,
  };
}

export async function getStaffDashboard(branchId = "branch-cape-town") {
  return {
    branch: branches.find((branch) => branch.id === branchId) ?? branches[0],
    queue: tickets
      .filter((ticket) => ticket.branchId === branchId && ticket.status !== "completed" && ticket.status !== "no-show")
      .sort((a, b) => a.position - b.position),
    documents,
    staffNotes,
    services,
  };
}

export async function getManagerDashboard(branchId = "branch-cape-town") {
  return {
    branch: branches.find((branch) => branch.id === branchId) ?? branches[0],
    metrics: branchMetrics,
    traffic: {
      hourly: hourlyTraffic,
      daily: dailyTraffic,
      weekly: weeklyTraffic,
    },
    staff: [
      { id: "staff-001", name: "Lerato Khumalo", role: "Supervisor", status: "Serving" },
      { id: "staff-002", name: "Ethan Jacobs", role: "Counter Agent", status: "Available" },
      { id: "staff-003", name: "Zanele Dlamini", role: "Document Review", status: "Break" },
    ],
    services,
  };
}

export async function getAdminDashboard() {
  return {
    branches,
    users: [
      { id: "user-citizen-001", displayName: "Naledi Mokoena", email: "naledi@example.com", role: "citizen" as Role },
      { id: "staff-001", displayName: "Lerato Khumalo", email: "lerato@civicflow.local", role: "staff" as Role },
      {
        id: "manager-001",
        displayName: "Sipho Maseko",
        email: "sipho@civicflow.local",
        role: "branch-manager" as Role,
      },
    ],
    permissions: [
      { role: "citizen", access: "Own tickets, appointments, documents, notifications" },
      { role: "staff", access: "Assigned branch queue, citizen documents, notes" },
      { role: "branch-manager", access: "Branch analytics, staff, service configuration" },
      { role: "system-admin", access: "All branches, users, permissions, analytics" },
    ],
    metrics: {
      nationalQueueLength: 286,
      activeBranches: branches.filter((branch) => !branch.isQueuePaused).length,
      appointmentsToday: 714,
      notificationDeliveryRate: 0.97,
    },
  };
}

export async function createTicket(input: { citizenId: string; branchId: string; serviceId: ServiceSlug }) {
  const queueNumber = `${input.branchId.slice(7, 10).toUpperCase()}-${String(tickets.length + 35).padStart(3, "0")}`;

  return {
    id: `ticket-${Date.now()}`,
    queueNumber,
    citizenId: input.citizenId,
    citizenName: currentUser.displayName,
    branchId: input.branchId,
    serviceId: input.serviceId,
    status: "waiting" as TicketStatus,
    position: tickets.filter((ticket) => ticket.branchId === input.branchId && ticket.status === "waiting").length + 1,
    estimatedWaitMinutes: 36,
    createdAt: new Date().toISOString(),
  };
}
