import { LitElement } from "lit";
import type { LocationSelector, LocationSelectorValue } from "../../data/selector";
import type { HomeAssistant } from "../../types";
import "../map/ha-locations-editor";
import "../ha-form/ha-form";
import "../ha-alert";
import "../ha-icon-button";
import "../item/ha-list-item-button";
import "../list/ha-list-base";
import "../ha-spinner";
import "../ha-svg-icon";
import "../input/ha-input";
export declare class HaLocationSelector extends LitElement {
    hass: HomeAssistant;
    selector: LocationSelector;
    value?: LocationSelectorValue;
    label?: string;
    helper?: string;
    disabled: boolean;
    private _working;
    private _places?;
    private _searchError;
    private _status?;
    private _input?;
    private _map;
    private _schema;
    protected willUpdate(): void;
    protected render(): import("lit-html").TemplateResult<1>;
    private _location;
    private _locationChanged;
    private _radiusChanged;
    private _valueChanged;
    private _computeLabel;
    private _addressSearch;
    private _searchKeyDown;
    private _inputChanged;
    private _searchButtonClicked;
    private _searchPlaces;
    private _renderPlace;
    private _placeSelected;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-selector-location": HaLocationSelector;
    }
}
