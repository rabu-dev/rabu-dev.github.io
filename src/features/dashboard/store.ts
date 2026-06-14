import { createStore } from "@tanstack/store";

export const dashboardStore = createStore({
  // estado inicial del dashboard
  filter: "7d" as "7d" | "30d",
  value: 50,
});
