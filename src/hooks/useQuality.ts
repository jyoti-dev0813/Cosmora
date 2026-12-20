"use client"

import { useSyncExternalStore } from "react"
import {
  getQualitySnapshot,
  mediumQuality,
  subscribeQuality,
  type Quality,
} from "@/lib/quality"

export function useQuality(): Quality {
  return useSyncExternalStore(subscribeQuality, getQualitySnapshot, () => mediumQuality)
}
