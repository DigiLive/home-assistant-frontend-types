import type { HassEntities } from "home-assistant-js-websocket";
import type { ConfigEntry } from "./config_entries";
import type { DataEntryFlowProgress } from "./data_entry_flow";
import type { EntityRegistryEntry } from "./entity/entity_registry";
import type { IntegrationSetup } from "./integration";
import type { RepairsIssue } from "./repairs";
import type { LoggedError } from "./system_log";
export type HealthStatus = "ok" | "warning" | "error" | "info";
export type OverallHealthStatus = Exclude<HealthStatus, "info">;
export interface ConfigEntryHealth {
    status: OverallHealthStatus;
    state: HealthStatus;
    entities: {
        status: HealthStatus;
        total: number;
        unavailable: EntityRegistryEntry[];
    };
    repairs: {
        status: HealthStatus;
        issues: RepairsIssue[];
    };
    logs: {
        status: HealthStatus;
        errors: number;
        warnings: number;
    };
    flows: {
        status: HealthStatus;
        flows: DataEntryFlowProgress[];
    };
    setupSeconds?: number;
}
export declare const computeConfigEntryHealth: (entry: ConfigEntry, entities: EntityRegistryEntry[], states: HassEntities, issues: RepairsIssue[], log: LoggedError[], flows: DataEntryFlowProgress[], setups: IntegrationSetup[], loggers?: string[]) => ConfigEntryHealth;
