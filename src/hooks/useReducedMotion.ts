"use client"

import { useSyncExternalStore } from "react"

function subscribe(onStoreChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)")
  query.addEventListener("change", onStoreChange)
  return () => query.removeEventListener("change", onStoreChange)
}

function snapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, snapshot, () => false)
}

function subscribeFine(onStoreChange: () => void) {
  const query = window.matchMedia("(pointer: fine)")
  query.addEventListener("change", onStoreChange)
  return () => query.removeEventListener("change", onStoreChange)
}

function fineSnapshot() {
  return window.matchMedia("(pointer: fine)").matches
}

export function useFinePointer() {
  return useSyncExternalStore(subscribeFine, fineSnapshot, () => false)
}
