import type { PropertyValues } from "lit";
import { LitElement } from "lit";
import "../../../components/animation/ha-fade-in";
import "../../../components/buttons/ha-call-service-button";
import "../../../components/ha-alert";
import "../../../components/ha-card";
import "../../../components/ha-dropdown";
import "../../../components/ha-dropdown-item";
import "../../../components/ha-icon-button";
import "../../../components/item/ha-list-item-button";
import "../../../components/list/ha-list-base";
import "../../../components/skeleton/ha-skeleton-text";
import type { LoggedError, SystemLogLevel } from "../../../data/system_log";
import type { HomeAssistant } from "../../../types";
export declare class SystemLogCard extends LitElement {
    hass: HomeAssistant;
    filter: string;
    header?: string;
    integrations?: string[];
    integrationLoggers?: string[];
    levels?: SystemLogLevel[];
    loaded: boolean;
    private _items?;
    fetchData(): Promise<void>;
    private _timestamp;
    private _multipleMessages;
    private _getFilteredItems;
    protected render(): import("lit-html").TemplateResult<1>;
    protected firstUpdated(changedProps: PropertyValues<this>): void;
    protected updated(changedProps: PropertyValues): void;
    protected serviceCalled(ev: any): void;
    private _handleOverflowAction;
    private _downloadLogs;
    private _openLog;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "system-log-card": SystemLogCard;
    }
    interface HASSDomEvents {
        "system-log-items-changed": {
            items: LoggedError[] | undefined;
        };
    }
}
