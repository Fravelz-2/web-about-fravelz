import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { doc, getFirestore, onSnapshot, type Firestore } from "firebase/firestore";

export type LifePulseConfig = {
  apiKey: string;
  authDomain: string;
  projectId: string;
  appId: string;
};

export function readLifePulseConfig(): LifePulseConfig | null {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim() ?? "";
  const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN?.trim() ?? "";
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim() ?? "";
  const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID?.trim() ?? "";
  if (!apiKey || !authDomain || !projectId || !appId) return null;
  return { apiKey, authDomain, projectId, appId };
}

function lifeApp(config: LifePulseConfig): FirebaseApp {
  return (
    getApps().find((app) => app.name === "life-pulse") ??
    initializeApp(config, "life-pulse")
  );
}

export function subscribeLifePulse(
  config: LifePulseConfig,
  onPulse: (lastPulseAt: string | null) => void,
  onError: () => void,
): () => void {
  const db: Firestore = getFirestore(lifeApp(config));
  return onSnapshot(
    doc(db, "proofOfLife", "fravelz"),
    (snapshot) => {
      const value = snapshot.exists() ? snapshot.get("lastPulseAt") : null;
      onPulse(typeof value === "string" && value.trim() ? value : null);
    },
    () => onError(),
  );
}
