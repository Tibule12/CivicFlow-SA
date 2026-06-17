export const collections = {
  users: "users",
  branches: "branches",
  services: "services",
  appointments: "appointments",
  tickets: "tickets",
  notifications: "notifications",
  documents: "documents",
  staffNotes: "staff_notes",
} as const;

export const firestoreIndexes = [
  "tickets: branchId ASC, status ASC, createdAt ASC",
  "appointments: citizenId ASC, dateTime ASC",
  "notifications: userId ASC, createdAt DESC",
  "documents: citizenId ASC, uploadedAt DESC",
  "staff_notes: ticketId ASC, createdAt DESC",
];
