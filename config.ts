// Auto-generated configuration for IVAC India Bangladesh AutoBot

export const config = {
  botName: "IVAC India Bangladesh",
  country: "Bangladesh",
  provider: "IVAC",
  destination: "India",
  loginUrl: "https://www.ivacbd.com",
  centers: [
  "Dhaka",
  "Rajshahi",
  "Chittagong",
  "Sylhet",
  "Khulna"
],
  visaCategories: [
  "Indian Visa"
],
  defaultPolling: {
    minIntervalSeconds: 30,
    maxIntervalSeconds: 60,
  },
  alerts: {
    telegram: {
      supportUser: "iqrouter",
    },
    whatsapp: {
      supportNumber: "+201200655872",
    },
  },
} as const;

export type RouteConfig = typeof config;
