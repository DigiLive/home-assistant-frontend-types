import type { TemplateResult } from "lit";
import { LitElement } from "lit";
import "../../../components/data-table/ha-data-table";
import "../../../components/ha-alert";
import "../../../components/ha-button";
import "../../../components/ha-card";
import "../../../components/ha-segmented-bar";
import "../../../components/ha-spinner";
import type { RecorderDatabaseUsage, RecorderTableUsage } from "../../../data/recorder";
export declare const groupSmallTables: (tables: RecorderTableUsage[], minShare?: number) => {
    tables: RecorderTableUsage[];
    otherBytes: number;
    totalBytes: number;
};
export declare const UNKNOWN_ROW_ID = "unknown";
export interface DatabaseUsageRow {
    id: string;
    states: number;
    statistics: number;
    statistics_short_term: number;
    bytes: number | null;
}
export declare const databaseUsageRows: (usage: RecorderDatabaseUsage) => DatabaseUsageRow[];
export declare class StorageDatabaseCard extends LitElement {
    narrow: boolean;
    usage?: RecorderDatabaseUsage | null;
    loading: boolean;
    analyzing: boolean;
    error?: string;
    private _localize;
    private _locale;
    private _hassConfig;
    private _themes;
    private _states;
    private _entityRegistry;
    protected render(): TemplateResult;
    private _renderUsage;
    private _tableSegments;
    private _rows;
    private _columns;
    private _analyze;
    private _openSettings;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "storage-database-card": StorageDatabaseCard;
    }
    interface HASSDomEvents {
        "database-analyze": undefined;
    }
}
