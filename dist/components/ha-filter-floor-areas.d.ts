import type { CSSResultGroup, PropertyValues } from "lit";
import { LitElement } from "lit";
import type { FloorAreasFilterValue } from "../data/data_table_filters";
import type { RelatedResult } from "../data/search";
import "./ha-expansion-panel";
import "./ha-floor-icon";
import "./ha-icon";
import "./ha-icon-button";
import "./ha-svg-icon";
import "./ha-tree-indicator";
import "./item/ha-list-item-base";
import "./item/ha-list-item-option";
import "./list/ha-list-selectable";
export declare class HaFilterFloorAreas extends LitElement {
    private _areasReg;
    private _floorsReg;
    private _i18n;
    private _api;
    private _devices;
    private _entities?;
    private _stateIds?;
    value?: FloorAreasFilterValue;
    type?: keyof RelatedResult;
    includeDisabledEntities: boolean;
    narrow: boolean;
    expanded: boolean;
    private _list?;
    private _content;
    private _panel;
    private _relatedRequestId;
    connectedCallback(): void;
    willUpdate(properties: PropertyValues): void;
    protected render(): import("lit-html").TemplateResult<1>;
    private _renderArea;
    private _handleAdded;
    private _handleRemoved;
    private _handleToggled;
    private _floorAreaIds;
    private _expandedChanged;
    private _areas;
    private _findRelated;
    private _itemsWithoutArea;
    private _handleClearFilterKeydown;
    private _clearFilter;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-filter-floor-areas": HaFilterFloorAreas;
    }
    interface HASSDomEvents {
        "data-table-filter-changed": {
            value: any;
            items: Set<string> | undefined;
        };
    }
}
