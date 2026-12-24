'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { VoiceMode } from './audioEngine';
import {
  clearAuthenticatedProgress,
  clearGuestProgress,
  getGuestProgressForMigration,
  hydrateAuthenticatedProgress,
  registerRemoteSync,
  type ActivityRecord,
  type AgeLevel,
  type KuttyProgressState,
} from './progressStore';

export interface AuthParent {
  id: string;
  fullName: string;
  email: string;
  role: 'parent' | 'admin';
  activeChildId: string | null;
  createdAt: string;
}

export interface AuthChild {
  id: string;
  parentId: string | null;
  name: string;
  age: number;
  ageLevel: AgeLevel;
  avatar: string;
  stars: number;
  isPremium: boolean;
  voiceMode: VoiceMode;
  displayLang: 'both' | 'en' | 'ta';
  createdAt?: string;
}

export interface AuthProgress {
  id: string;
  parentId: string;
  childId: string;
  stars: number;
  completedActivities: string[];
  completedGames: string[];
  storiesRead: string[];
  songsCompleted: string[];
  recentHistory: ActivityRecord[];
  updatedAt?: string;
}

interface SessionPayload {
  parent: AuthParent;
  children: AuthChild[];
  activeChildId: string;
  progress: AuthProgress;
}

interface ActionResult {
  ok: boolean;
  error?: string;
}

interface RegisterInput {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
  childName?: string;
  childAge?: number;
}

interface ChildInput {
  name: string;
  age: number;
  ageLevel?: AgeLevel;
  avatar?: string;
  voiceMode?: VoiceMode;
  displayLang?: 'both' | 'en' | 'ta';
}

interface AuthContextValue {
  status: 'loading' | 'authenticated' | 'unauthenticated';
  parent: AuthParent | null;
  childrenList: AuthChild[];
  activeChild: AuthChild | null;
  progress: AuthProgress | null;
  login: (email: string, password: string) => Promise<ActionResult>;
  register: (input: RegisterInput) => Promise<ActionResult>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
  addChild: (input: ChildInput) => Promise<ActionResult>;
  updateChild: (childId: string, patch: Partial<ChildInput>) => Promise<ActionResult>;
  deleteChild: (childId: string) => Promise<ActionResult>;
  selectChild: (childId: string) => Promise<ActionResult>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function toProgressStoreState(child: AuthChild, prog: AuthProgress): KuttyProgressState {
  return {
    childId: child.id,
    childName: child.name,
    childAge: child.age,
    ageLevel: child.ageLevel,
    avatar: child.avatar || '😊',
    stars: prog.stars ?? child.stars ?? 0,
    completedGames: prog.completedGames ?? [],
    completedActivities: prog.completedActivities ?? [],
    storiesRead: prog.storiesRead ?? [],
    songsCompleted: prog.songsCompleted ?? [],
    recentHistory: prog.recentHistory ?? [],
    voiceMode: child.voiceMode,
    muted: false,
    isPremium: child.isPremium,
    displayLang: child.displayLang,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<'loading' | 'authenticated' | 'unauthenticated'>('loading');
  const [parent, setParent] = useState<AuthParent | null>(null);
  const [childrenList, setChildrenList] = useState<AuthChild[]>([]);
  const [activeChildId, setActiveChildId] = useState<string | null>(null);
  const [progress, setProgress] = useState<AuthProgress | null>(null);

  const applySession = useCallback((data: SessionPayload) => {
    setParent(data.parent);
    setChildrenList(data.children);
    setActiveChildId(data.activeChildId);
    setProgress(data.progress);
    setStatus('authenticated');

    const child =
      data.children.find((c) => c.id === data.activeChildId) ?? data.children[0] ?? null;
    if (child && data.progress) {
      hydrateAuthenticatedProgress(toProgressStoreState(child, data.progress));
    }
  }, []);

  const clearSession = useCallback(() => {
    setParent(null);
    setChildrenList([]);
    setActiveChildId(null);
    setProgress(null);
    setStatus('unauthenticated');
    clearAuthenticatedProgress();
  }, []);

  // Register background sync handler so any star/story/song/game update persists to MongoDB
  useEffect(() => {
    registerRemoteSync((childId, state) => {
      void fetch(`/api/progress/${encodeURIComponent(childId)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stars: state.stars,
          completedActivities: state.completedActivities,
          completedGames: state.completedGames,
          storiesRead: state.storiesRead,
          songsCompleted: state.songsCompleted,
          recentHistory: state.recentHistory.slice(0, 50),
        }),
      })
        .then(async (res) => {
          if (!res.ok) return;
          const json = (await res.json()) as { success?: boolean; data?: { progress?: AuthProgress } };
          if (json.success && json.data?.progress) {
            setProgress(json.data.progress);
            setChildrenList((prev) =>
              prev.map((c) => (c.id === childId ? { ...c, stars: json.data!.progress!.stars } : c))
            );
          }
        })
        .catch(() => {
          // Transient offline error; state stays updated in session memory
        });
    });
    return () => registerRemoteSync(null);
  }, []);

  const refreshSession = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me', { cache: 'no-store' });
      if (!res.ok) {
        clearSession();
        return;
      }
      const json = (await res.json()) as { success?: boolean; data?: SessionPayload };
      if (json.success && json.data) {
        applySession(json.data);
      } else {
        clearSession();
      }
    } catch {
      clearSession();
    }
  }, [applySession, clearSession]);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const login = useCallback(
    async (email: string, password: string): Promise<ActionResult> => {
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        const json = (await res.json()) as {
          success?: boolean;
          data?: SessionPayload;
          error?: { message?: string };
        };
        if (!res.ok || !json.success || !json.data) {
          return { ok: false, error: json.error?.message ?? 'Invalid email or password.' };
        }
        applySession(json.data);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Unable to reach the server. Please try again.' };
      }
    },
    [applySession]
  );

  const register = useCallback(
    async (input: RegisterInput): Promise<ActionResult> => {
      try {
        const guestProgress = getGuestProgressForMigration();
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...input,
            guestProgress: guestProgress ?? undefined,
          }),
        });
        const json = (await res.json()) as {
          success?: boolean;
          data?: SessionPayload;
          error?: { message?: string };
        };
        if (!res.ok || !json.success || !json.data) {
          return { ok: false, error: json.error?.message ?? 'Unable to create your account.' };
        }
        clearGuestProgress();
        applySession(json.data);
        return { ok: true };
      } catch {
        return { ok: false, error: 'Unable to reach the server. Please try again.' };
      }
    },
    [applySession]
  );

  const logout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // Clear local session regardless of network state
    }
    clearSession();
  }, [clearSession]);

  const addChild = useCallback(
    async (input: ChildInput): Promise<ActionResult> => {
      try {
        const res = await fetch('/api/children', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...input, setAsActive: true }),
        });
        const json = (await res.json()) as {
          success?: boolean;
          data?: { child: AuthChild; progress: AuthProgress };
          error?: { message?: string };
        };
        if (!res.ok || !json.success || !json.data) {
          return { ok: false, error: json.error?.message ?? 'Unable to add child profile.' };
        }
        const { child, progress: childProg } = json.data;
        setChildrenList((prev) => [...prev, child]);
        setActiveChildId(child.id);
        setProgress(childProg);
        hydrateAuthenticatedProgress(toProgressStoreState(child, childProg));
        return { ok: true };
      } catch {
        return { ok: false, error: 'Unable to reach the server. Please try again.' };
      }
    },
    []
  );

  const updateChild = useCallback(
    async (childId: string, patch: Partial<ChildInput>): Promise<ActionResult> => {
      try {
        const res = await fetch(`/api/children/${encodeURIComponent(childId)}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(patch),
        });
        const json = (await res.json()) as {
          success?: boolean;
          data?: { child: AuthChild };
          error?: { message?: string };
        };
        if (!res.ok || !json.success || !json.data) {
          return { ok: false, error: json.error?.message ?? 'Unable to update child profile.' };
        }
        const updated = json.data.child;
        setChildrenList((prev) => prev.map((c) => (c.id === childId ? updated : c)));
        if (childId === activeChildId && progress) {
          hydrateAuthenticatedProgress(toProgressStoreState(updated, progress));
        }
        return { ok: true };
      } catch {
        return { ok: false, error: 'Unable to reach the server. Please try again.' };
      }
    },
    [activeChildId, progress]
  );

  const selectChild = useCallback(async (childId: string): Promise<ActionResult> => {
    try {
      const res = await fetch(`/api/children/${encodeURIComponent(childId)}/select`, {
        method: 'PUT',
      });
      const json = (await res.json()) as {
        success?: boolean;
        data?: { activeChildId: string; child: AuthChild; progress: AuthProgress };
        error?: { message?: string };
      };
      if (!res.ok || !json.success || !json.data) {
        return { ok: false, error: json.error?.message ?? 'Unable to switch child profile.' };
      }
      setActiveChildId(json.data.activeChildId);
      setProgress(json.data.progress);
      hydrateAuthenticatedProgress(toProgressStoreState(json.data.child, json.data.progress));
      return { ok: true };
    } catch {
      return { ok: false, error: 'Unable to reach the server. Please try again.' };
    }
  }, []);

  const deleteChild = useCallback(
    async (childId: string): Promise<ActionResult> => {
      try {
        const res = await fetch(`/api/children/${encodeURIComponent(childId)}`, {
          method: 'DELETE',
        });
        const json = (await res.json()) as {
          success?: boolean;
          data?: { deletedId: string; activeChildId: string | null };
          error?: { message?: string };
        };
        if (!res.ok || !json.success || !json.data) {
          return { ok: false, error: json.error?.message ?? 'Unable to delete child profile.' };
        }
        await refreshSession();
        return { ok: true };
      } catch {
        return { ok: false, error: 'Unable to reach the server. Please try again.' };
      }
    },
    [refreshSession]
  );

  const activeChild = useMemo(
    () => childrenList.find((c) => c.id === activeChildId) ?? childrenList[0] ?? null,
    [childrenList, activeChildId]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      status,
      parent,
      childrenList,
      activeChild,
      progress,
      login,
      register,
      logout,
      refreshSession,
      addChild,
      updateChild,
      deleteChild,
      selectChild,
    }),
    [
      status,
      parent,
      childrenList,
      activeChild,
      progress,
      login,
      register,
      logout,
      refreshSession,
      addChild,
      updateChild,
      deleteChild,
      selectChild,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return ctx;
}
