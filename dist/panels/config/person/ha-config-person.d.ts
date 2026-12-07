import type { PropertyValues } from "lit";
import { LitElement } from "lit";
import "../../../components/ha-button";
import "../../../components/ha-card";
import "../../../components/ha-svg-icon";
import "../../../components/item/ha-list-item-base";
import "../../../components/item/ha-list-item-button";
import "../../../components/list/ha-list-base";
import "../../../components/user/ha-person-badge";
import "../../../layouts/hass-loading-screen";
import "../../../layouts/hass-tabs-subpage";
import type { HomeAssistant, Route } from "../../../types";
import "../ha-config-section";
export declare class HaConfigPerson extends LitElement {
    hass?: HomeAssistant;
    isWide: boolean;
    route: Route;
    private _storageItems?;
    private _configItems?;
    private _usersLoad?;
    protected render(): import("lit-html").TemplateResult<1>;
    protected firstUpdated(changedProps: PropertyValues<this>): void;
    private _fetchData;
    private _openDialogIfPersonSpecifiedInRoute;
    private _createPerson;
    private _openEditEntry;
    private _allowedUsers;
    private _openDialog;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-config-person": HaConfigPerson;
    }
}
