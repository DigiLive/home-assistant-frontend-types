import type { HassConfig } from "home-assistant-js-websocket";
import type { LocalizeFunc } from "../../../common/translations/localize";
import { type LoggedError, type SystemLogLevel } from "../../../data/system_log";
import type { FrontendLocaleData } from "../../../data/translation";
export declare const LOG_LEVELS: ({
    path: string;
    color: "var(--error-color)";
    level: "critical" | "error" | "warning";
} | {
    path: string;
    color: "var(--error-color)";
    level: "critical" | "error" | "warning";
} | {
    path: string;
    color: "var(--warning-color)";
    level: "critical" | "error" | "warning";
})[];
export declare const formatSystemLogTime: (date: any, locale: FrontendLocaleData, config: HassConfig) => string;
export declare const formatSystemLogMultipleMessages: (item: LoggedError, localize: LocalizeFunc, locale: FrontendLocaleData, config: HassConfig) => string;
export interface SystemLogFilters {
    search: string;
    loggers?: string[];
    levels?: SystemLogLevel[];
}
export declare const filterSystemLogItems: (items: LoggedError[], { search, loggers, levels }: SystemLogFilters, localize: LocalizeFunc, locale: FrontendLocaleData, config: HassConfig) => LoggedError[];
