import type { CSSResultGroup } from "lit";
import { LitElement } from "lit";
import "./ha-expansion-panel";
import "./ha-icon";
import "./ha-icon-button";
import "./ha-label";
import "./input/ha-input-search";
import "./item/ha-list-item-button";
import "./item/ha-list-item-option";
import "./list/ha-list-base";
import "./list/ha-list-selectable";
export declare class HaFilterLabels extends LitElement {
    value?: string[];
    narrow: boolean;
    expanded: boolean;
    private _i18n;
    private _labels?;
    private _filter?;
    private _content;
    private _panel;
    private _filteredLabels;
    protected render(): import("lit-html").TemplateResult<1>;
    private _manageLabels;
    private _expandedChanged;
    private _handleSearchChange;
    private _handleItemToggled;
    private _clearFilter;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-filter-labels": HaFilterLabels;
    }
}
