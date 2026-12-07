import type { CSSResultGroup, TemplateResult } from "lit";
import { LitElement } from "lit";
import "./ha-domain-icon";
import "./ha-expansion-panel";
import "./ha-badge";
import "./ha-svg-icon";
import "./ha-tooltip";
import "./item/ha-list-item-option";
import "./list/ha-list-selectable";
import "./input/ha-input-search";
export interface IntegrationFilterCount {
    key: string;
    path: string;
    count: number;
    label: string;
    color?: string;
}
export declare class HaFilterIntegrations extends LitElement {
    value?: string[];
    narrow: boolean;
    expanded: boolean;
    /** Counts to show beside each integration, by domain. */
    counts?: Record<string, IntegrationFilterCount[]>;
    private _i18n;
    private _manifests?;
    private _manifestList;
    private _filter?;
    private _content;
    private _panel;
    protected render(): TemplateResult<1>;
    private _renderCounts;
    private _expandedChanged;
    protected firstUpdated(): void;
    private _integrations;
    private _handleItemToggled;
    private _clearFilter;
    private _handleSearchChange;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-filter-integrations": HaFilterIntegrations;
    }
}
