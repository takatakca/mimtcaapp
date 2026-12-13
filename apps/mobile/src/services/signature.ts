import { CryptoDigestAlgorithm, digestStringAsync } from "expo-crypto";
import * as SecureStore from "expo-secure-store";
import { validSignature } from "../lib/signature";

export type SignatureScope = { userId: string; accountId: string; sender: string };

async function storageKey({ userId, accountId, sender }: SignatureScope) {
  if (!userId || !accountId || !sender) throw new Error("Missing signature scope");
  // No phone number, handle or account identifier in keychain labels.
  const digest = await digestStringAsync(CryptoDigestAlgorithm.SHA256, JSON.stringify([userId, accountId, sender]));
  return "mimt.signature." + digest;
}

export async function readSignature(scope: SignatureScope) {
  return (await SecureStore.getItemAsync(await storageKey(scope))) ?? "";
}

/** Called only after an explicit save, independently of insertion or sending. */
export async function saveSignature(scope: SignatureScope, value: string) {
  if (!validSignature(value)) throw new Error("Invalid signature");
  await SecureStore.setItemAsync(await storageKey(scope), value.trim(), {
    keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  });
}
