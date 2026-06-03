import { useSyncExternalStore } from "react";
import {
  getPublicSiteSnapshot,
  getServerPublicSiteSnapshot,
  subscribeSiteStore,
} from "@/lib/site-store";

export function useSiteState() {
  return useSyncExternalStore(
    subscribeSiteStore,
    getPublicSiteSnapshot,
    getServerPublicSiteSnapshot,
  );
}
