import type { AppState } from "@/types";

/**
 * Contrato de persistência. Hoje usa localStorage; para o Supabase, basta criar
 * outra implementação assíncrona desta interface e trocar o export no fim do arquivo.
 */
export interface AppRepository {
  load(): Promise<AppState>;
  save(state: AppState): Promise<void>;
}

export const emptyState: AppState = { profile: null, favorites: [], journey: [], readNotifications: [], requests: [], supports: [], demands: [], partnerApplication: null };

const KEY = "aya:v1";

const localRepository: AppRepository = {
  async load() {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyState;
    try {
      return { ...emptyState, ...JSON.parse(raw) };
    } catch {
      console.warn("Dados locais corrompidos; iniciando um perfil novo.");
      return emptyState;
    }
  },
  async save(state) {
    // Um parceiro pode se cadastrar sem ter perfil de pessoa usuária.
    if (state.profile || state.partnerApplication) localStorage.setItem(KEY, JSON.stringify(state));
    else localStorage.removeItem(KEY);
  },
};

export const repository: AppRepository = localRepository;
