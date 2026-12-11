"use client";

import { KidsHome } from "@/components/kids/home";
import { useProfile } from "@/hooks/use-app";
import { Dashboard } from "./dashboard";

export const HomeView = () => (useProfile().ageGroup === "crianca" ? <KidsHome /> : <Dashboard />);
