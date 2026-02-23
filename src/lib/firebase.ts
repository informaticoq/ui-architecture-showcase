// MOCK FIREBASE SETUP FOR ARCHITECTURE SHOWCASE
// This file demonstrates the setup without exposing real API keys.
// In a real application, initialize Firebase with environment variables.

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Simulated config structure
const firebaseConfig = {
  apiKey: "mock-api-key",
  authDomain: "mock-auth-domain",
  projectId: "mock-project-id",
  storageBucket: "mock-storage-bucket",
  messagingSenderId: "mock-sender-id",
  appId: "mock-app-id"
};

// Only initialize if we are in a browser environment to prevent SSR issues
const app = typeof window !== "undefined" ? initializeApp(firebaseConfig) : {} as any;

// Export the mock auth instance
export const auth = typeof window !== "undefined" ? getAuth(app) : {} as any;