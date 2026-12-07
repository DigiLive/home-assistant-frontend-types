import type { PropertyValues } from "lit";
import { LitElement } from "lit";
import type { HassServiceTargetWithExclude } from "../data/target";
import type { HomeAssistant } from "../types";
import "./ha-checkbox";
import "./ha-icon-button";
import "./ha-markdown";
import "./ha-selector/ha-selector";
import "./ha-service-picker";
import "./ha-service-section-icon";
import "./ha-input-helper-text";
import "./ha-settings-row";
import "./ha-yaml-editor";
export declare class HaServiceControl extends LitElement {
    hass: HomeAssistant;
    value?: {
        action: string;
        target?: HassServiceTargetWithExclude;
        data?: Record<string, any>;
    };
    disabled: boolean;
    narrow: boolean;
    showServiceId: boolean;
    hidePicker: boolean;
    hideDescription: boolean;
    /** Error shown below the target picker. */
    targetError?: string;
    /** Errors shown below the data fields, keyed by field. */
    dataErrors?: Record<string, string>;
    /** Error of the data as a whole. */
    dataError?: string;
    private _value;
    private _checkedKeys;
    private _manifest?;
    private _yamlEditor?;
    private _stickySelector;
    protected willUpdate(changedProperties: PropertyValues<this>): void;
    private _getServiceInfo;
    private _getTargetedEntities;
    private _targetEntitiesForService;
    private _filterField;
    private _targetSelector;
    protected render(): import("lit-html").TemplateResult<1>;
    private _getSectionDescription;
    private _hasFilteredFields;
    private _renderField;
    private _unshownErrors;
    private _renderError;
    private _selectorContext;
    private _localizeValueCallback;
    private _toggleCheckbox;
    private _checkboxChanged;
    private _serviceChanged;
    private _entityPicked;
    private _targetChanged;
    private _serviceDataChanged;
    private _dataChanged;
    private _fetchManifest;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-service-control": HaServiceControl;
    }
}
