import type { HomeAssistant } from "../types";
export type SystemLogLevel = "critical" | "error" | "warning" | "info" | "debug";
export declare const SYSTEM_LOG_LEVELS: readonly ["critical", "error", "warning"];
export interface LoggedError {
    name: string;
    message: [string, ...string[]];
    level: SystemLogLevel;
    source: [string, number];
    exception: string;
    count: number;
    timestamp: number;
    first_occurred: number;
}
export declare const fetchSystemLog: (callWS: HomeAssistant["callWS"]) => Promise<LoggedError[]>;
export declare const getLoggedErrorIntegration: (item: LoggedError) => string;
export declare const isCustomIntegrationError: (item: LoggedError) => boolean;
