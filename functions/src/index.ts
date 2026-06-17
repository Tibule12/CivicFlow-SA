import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getMessaging } from "firebase-admin/messaging";
import { onDocumentCreated, onDocumentUpdated } from "firebase-functions/v2/firestore";
import { logger } from "firebase-functions";

initializeApp();

const db = getFirestore();

export const onTicketCreated = onDocumentCreated("tickets/{ticketId}", async (event) => {
  const ticket = event.data?.data();

  if (!ticket) {
    return;
  }

  await db.collection("notifications").add({
    userId: ticket.citizenId,
    title: "Queue joined",
    body: `Your queue number is ${ticket.queueNumber}.`,
    channel: "push",
    read: false,
    createdAt: new Date().toISOString(),
  });

  logger.info("Ticket notification created", { ticketId: event.params.ticketId });
});

export const onTicketUpdated = onDocumentUpdated("tickets/{ticketId}", async (event) => {
  const before = event.data?.before.data();
  const after = event.data?.after.data();

  if (!before || !after || before.position === after.position) {
    return;
  }

  await db.collection("notifications").add({
    userId: after.citizenId,
    title: "Queue position updated",
    body: `You are now ${after.position} in line.`,
    channel: "push",
    read: false,
    createdAt: new Date().toISOString(),
  });
});

export const onNotificationCreated = onDocumentCreated("notifications/{notificationId}", async (event) => {
  const notification = event.data?.data();

  if (!notification?.fcmToken) {
    return;
  }

  await getMessaging().send({
    token: notification.fcmToken,
    notification: {
      title: notification.title,
      body: notification.body,
    },
  });
});
