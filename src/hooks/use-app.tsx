"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { itemById } from "@/data/catalog";
import { demoJourney } from "@/lib/catalog";
import { emptyState, repository } from "@/lib/repository";
import type { AppState, Demand, PartnerApplication, Profile, ServiceRequest } from "@/types";

interface AppContextValue extends AppState {
  ready: boolean;
  saveFailed: boolean;
  createProfile(profile: Profile): void;
  updateProfile(patch: Partial<Profile>): void;
  clearProfile(): void;
  toggleFavorite(id: string): void;
  startJourney(id: string): void;
  setStepsDone(id: string, done: number): void;
  leaveJourney(id: string): void;
  markNotificationsRead(ids: string[]): void;
  addRequest(request: Omit<ServiceRequest, "createdAt">): void;
  cancelRequest(itemId: string): void;
  toggleSupport(id: string): void;
  addDemand(demand: Omit<Demand, "id" | "createdAt">): void;
  removeDemand(id: string): void;
  applyAsPartner(application: Omit<PartnerApplication, "createdAt">): void;
  withdrawPartner(): void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(emptyState);
  const [ready, setReady] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  useEffect(() => {
    repository
      .load()
      .then(setState)
      .catch(() => setSaveFailed(true))
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (!ready) return;
    repository.save(state).then(() => setSaveFailed(false), () => setSaveFailed(true));
  }, [state, ready]);

  const value = useMemo<AppContextValue>(
    () => ({
      ...state,
      ready,
      saveFailed,
      createProfile: (profile) => setState((s) => ({ ...emptyState, partnerApplication: s.partnerApplication, profile, journey: demoJourney(profile) })),
      updateProfile: (patch) => setState((s) => (s.profile ? { ...s, profile: { ...s.profile, ...patch } } : s)),
      clearProfile: () => setState(emptyState),
      toggleFavorite: (id) =>
        setState((s) => ({
          ...s,
          favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [id, ...s.favorites],
        })),
      startJourney: (id) =>
        setState((s) =>
          s.journey.some((j) => j.itemId === id) ? s : { ...s, journey: [{ itemId: id, done: 0 }, ...s.journey] },
        ),
      setStepsDone: (id, done) =>
        setState((s) => ({
          ...s,
          journey: s.journey.map((j) =>
            j.itemId === id ? { ...j, done: Math.max(0, Math.min(done, itemById.get(id)?.steps.length ?? 0)) } : j,
          ),
        })),
      leaveJourney: (id) => setState((s) => ({ ...s, journey: s.journey.filter((j) => j.itemId !== id) })),
      markNotificationsRead: (ids) =>
        setState((s) => ({ ...s, readNotifications: [...new Set([...s.readNotifications, ...ids])] })),
      addRequest: (request) =>
        setState((s) => ({
          ...s,
          requests: [{ ...request, createdAt: new Date().toISOString() }, ...s.requests.filter((r) => r.itemId !== request.itemId)],
          // Parceiros não têm etapas, então não entram na jornada.
          journey: !itemById.has(request.itemId) || s.journey.some((j) => j.itemId === request.itemId) ? s.journey : [{ itemId: request.itemId, done: 0 }, ...s.journey],
        })),
      cancelRequest: (itemId) => setState((s) => ({ ...s, requests: s.requests.filter((r) => r.itemId !== itemId) })),
      toggleSupport: (id) =>
        setState((s) => ({ ...s, supports: s.supports.includes(id) ? s.supports.filter((x) => x !== id) : [...s.supports, id] })),
      addDemand: (demand) =>
        setState((s) => ({ ...s, demands: [{ ...demand, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...s.demands] })),
      removeDemand: (id) => setState((s) => ({ ...s, demands: s.demands.filter((d) => d.id !== id) })),
      applyAsPartner: (application) => setState((s) => ({ ...s, partnerApplication: { ...application, createdAt: new Date().toISOString() } })),
      withdrawPartner: () => setState((s) => ({ ...s, partnerApplication: null })),
    }),
    [state, ready, saveFailed],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp precisa estar dentro de AppProvider");
  return context;
}

/** Para telas dentro do AppShell, que só renderiza com perfil existente. */
export function useProfile(): Profile {
  const { profile } = useApp();
  if (!profile) throw new Error("useProfile exige um perfil cadastrado");
  return profile;
}
