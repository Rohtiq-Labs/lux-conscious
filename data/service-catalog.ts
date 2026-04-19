import type { MessageKey } from "@/data/messages";

export const SERVICE_CARD_KEYS = [
  "standard",
  "deep",
  "moveout",
  "detail",
  "event",
  "pet",
] as const;

export type ServiceCardKey = (typeof SERVICE_CARD_KEYS)[number];

export const bookingServiceKeys = [
  "standard",
  "deep",
  "moveout",
  "detail",
  "event",
  "consult",
  "team",
  "other",
] as const;

export type BookingServiceKey = (typeof bookingServiceKeys)[number];

export const serviceTitleKey = (key: ServiceCardKey): MessageKey =>
  `service.${key}.title` as MessageKey;

export const serviceDescriptionKey = (key: ServiceCardKey): MessageKey =>
  `service.${key}.desc` as MessageKey;

export const bookingServiceLabelKey = (
  key: BookingServiceKey,
): MessageKey => `booking.svc.${key}` as MessageKey;
