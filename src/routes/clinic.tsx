import { createFileRoute } from "@tanstack/react-router";
import { ClinicApp } from "@/components/clinic-app";

export const Route = createFileRoute("/clinic")({ component: ClinicApp });
