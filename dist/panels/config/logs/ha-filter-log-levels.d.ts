import type { CSSResultGroup } from "lit";
import { LitElement } from "lit";
import "../../../components/ha-expansion-panel";
import "../../../components/ha-icon-button";
import "../../../components/ha-svg-icon";
import "../../../components/item/ha-list-item-option";
import "../../../components/list/ha-list-selectable";
import type { SystemLogLevel } from "../../../data/system_log";
export declare class HaFilterLogLevels extends LitElement {
    private _localize;
    value?: SystemLogLevel[];
    /** Number of log entries per level. */
    counts?: Partial<Record<SystemLogLevel, number>>;
    expanded: boolean;
    private _content;
    private _panel;
    protected render(): import("lit-html").TemplateResult<1>;
    private _renderContent;
    private _expandedChanged;
    private _handleItemToggled;
    private _clearFilter;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-filter-log-levels": HaFilterLogLevels;
    }
}
