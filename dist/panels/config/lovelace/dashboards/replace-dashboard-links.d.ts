import type { LovelaceRawConfig } from "../../../../data/lovelace/config/types";
/**
 * Points a root-relative path at another dashboard. Only the first segment is
 * replaced, so a view that shares its path with the dashboard keeps it.
 */
export declare const replaceDashboardInPath: (path: string, fromUrlPath: string, toUrlPath: string) => string;
export declare const replaceDashboardLinks: (config: LovelaceRawConfig, fromUrlPath: string, toUrlPath: string) => LovelaceRawConfig;
