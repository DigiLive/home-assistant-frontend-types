import type { CSSResultGroup } from "lit";
import { LitElement } from "lit";
import "../../../components/chips/ha-assist-chip";
import "../../../components/ha-button";
import "../../../components/ha-icon-button";
import "../../../components/ha-svg-icon";
import "../../../components/ha-tooltip";
import type { MarketplaceData } from "../../../data/marketplace/marketplace";
import "../../../layouts/hass-tabs-subpage-data-table";
import type { Route } from "../../../types";
export declare class HaMarketplaceCustomRepositories extends LitElement {
    marketplace: MarketplaceData;
    narrow: boolean;
    route: Route;
    private _i18n;
    private _api;
    private _selected;
    private _removing;
    private _dataTable;
    private _customRepositories;
    private _columns;
    protected render(): import("lit-html").TemplateResult<1>;
    private _handleRowClicked;
    private _addFromLink;
    private _handleSelectionChanged;
    private _removeSelected;
    private _removeRepositories;
    private _handleRemoveClick;
    static styles: CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-marketplace-custom-repositories": HaMarketplaceCustomRepositories;
    }
}
