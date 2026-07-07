import { phoneNumber } from "../data";

export const whatsappUrl = (message) =>
  `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

export const reservationMessage =
  "Hello Terra Spice, I would like to reserve a table. Please share availability.";

export const eventMessage = ({ name, phone, eventType, guestCount, date, message }) =>
  [
    "Hello Terra Spice, I would like to plan a celebration.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Event Type: ${eventType}`,
    `Guest Count: ${guestCount}`,
    `Preferred Date: ${date}`,
    `Message: ${message || "N/A"}`,
  ].join("\n");
