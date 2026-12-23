import { createFileRoute } from "@tanstack/react-router";
import ServicePage from "../features/HomePage";

export const Route = createFileRoute("/")({
  component: ServicePage,
});