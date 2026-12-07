import type { PropertyValues, TemplateResult } from "lit";
import { LitElement, nothing } from "lit";
import "../../../components/ha-alert";
import "../../../components/ha-bar";
import "../../../components/ha-button";
import "../../../components/ha-icon-button";
import "../../../components/ha-icon-next";
import "../../../components/ha-segmented-bar";
import "../../../components/ha-spinner";
import "../../../components/ha-svg-icon";
import "../../../components/item/ha-list-item-base";
import "../../../components/item/ha-list-item-button";
import "../../../components/list/ha-list-base";
import "../../../layouts/hass-subpage";
import type { HomeAssistant, Route } from "../../../types";
import "./storage-breakdown-chart";
import "./storage-database-card";
declare class HaConfigSectionStorage extends LitElement {
    hass: HomeAssistant;
    route: Route;
    narrow: boolean;
    private _error?;
    private _hostInfo?;
    private _storageInfo?;
    private _mountsInfo?;
    private _mountUsage;
    private _mountUsageGeneration;
    private _databaseUsage?;
    private _databaseLoading;
    private _databaseAnalyzing;
    private _databaseError?;
    private _databaseRequested;
    protected firstUpdated(changedProps: PropertyValues<this>): Promise<void>;
    protected willUpdate(changedProps: PropertyValues<this>): void;
    protected render(): TemplateResult | typeof nothing;
    private _renderMounts;
    private _renderDiskLifeTime;
    private _renderMountContent;
    private _renderMountUsage;
    private _load;
    private _loadStorageInfo;
    private _loadDatabaseUsage;
    private _analyzeDatabase;
    private _databaseErrorMessage;
    private _moveDatadisk;
    private _navigateToUpdates;
    private _reloadMount;
    private _addMount;
    private _changeMount;
    private _reloadMounts;
    private _loadMountUsage;
    private _setMountUsage;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-config-section-storage": HaConfigSectionStorage;
    }
}
export {};
