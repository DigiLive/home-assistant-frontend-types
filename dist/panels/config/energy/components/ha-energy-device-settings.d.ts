import type { CSSResultGroup, TemplateResult } from "lit";
import { LitElement } from "lit";
import "../../../../components/automation/ha-automation-row";
import "../../../../components/ha-card";
import "../../../../components/ha-button";
import "../../../../components/ha-icon-button";
import "../../../../components/ha-sortable";
import "../../../../components/ha-svg-icon";
import "../../../../components/ha-tooltip";
import type { EnergyPreferences, EnergyPreferencesValidation } from "../../../../data/energy";
import type { StatisticsMetaData } from "../../../../data/recorder";
import type { HomeAssistant } from "../../../../types";
import "../ha-energy-editor-page";
import "./ha-energy-validation-result";
export declare class EnergyDeviceSettings extends LitElement {
    hass: HomeAssistant;
    preferences: EnergyPreferences;
    statsMetadata?: Record<string, StatisticsMetaData>;
    validationResult?: EnergyPreferencesValidation;
    /** Path of the list page, editors open on pages under it instead of dialogs */
    listPath?: string;
    /** Shows the editor page of the item with this key, or `new` to add one */
    editKey?: string;
    narrow: boolean;
    protected render(): TemplateResult;
    private _renderDevice;
    private _deviceLabels;
    private _deviceName;
    private _renderIssueIndicator;
    private _itemMoved;
    private _addDevice;
    private _editDevice;
    private _openEditor;
    private _editorHref;
    private _editorConfig;
    private _deviceIndex;
    private _editorPage;
    private _pageConfig;
    private _saveDevice;
    private _sanitizeParents;
    private _deleteDeviceClicked;
    private _deleteDevice;
    private _savePreferences;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-energy-device-settings": EnergyDeviceSettings;
    }
}
