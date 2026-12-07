import type { CSSResultGroup, TemplateResult } from "lit";
import { LitElement } from "lit";
import "../../../../components/automation/ha-automation-row";
import "../../../../components/ha-button";
import "../../../../components/ha-card";
import "../../../../components/ha-icon-button";
import "../../../../components/ha-svg-icon";
import type { EnergyPreferences, EnergyPreferencesValidation } from "../../../../data/energy";
import type { StatisticsMetaData } from "../../../../data/recorder";
import type { HomeAssistant } from "../../../../types";
import "../ha-energy-editor-page";
import "./ha-energy-validation-result";
export declare class EnergyGridSettings extends LitElement {
    hass: HomeAssistant;
    preferences: EnergyPreferences;
    statsMetadata?: Record<string, StatisticsMetaData>;
    validationResult?: EnergyPreferencesValidation;
    /** Path of the list page, editors open on pages under it instead of dialogs */
    listPath?: string;
    /** Shows the editor page of the item with this key, or `new` to add one */
    editKey?: string;
    narrow: boolean;
    private _co2ConfigEntry?;
    protected firstUpdated(): void;
    protected render(): TemplateResult;
    private _sourceName;
    private _fetchCO2SignalConfigEntries;
    private _addCO2Sensor;
    private _removeCO2Sensor;
    private _addSource;
    private _editSource;
    private _openEditor;
    private _editorHref;
    private _editorConfig;
    private _sourceIndex;
    private _editorPage;
    private _pageConfig;
    private _saveSource;
    private _deleteSourceClicked;
    private _deleteSource;
    private _savePreferences;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-energy-grid-settings": EnergyGridSettings;
    }
}
