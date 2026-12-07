import "../../../layouts/hass-error-screen";
import type { CSSResultGroup, PropertyValues, TemplateResult } from "lit";
import { LitElement, nothing } from "lit";
import "../../../layouts/hass-loading-screen";
import "../../../layouts/hass-tabs-subpage";
import type { HomeAssistant, Route } from "../../../types";
import "../../../components/ha-alert";
import "./components/ha-energy-device-settings";
import "./components/ha-energy-device-settings-water-gas";
import "./components/ha-energy-grid-settings";
import "./components/ha-energy-solar-settings";
import "./components/ha-energy-home-settings";
import "./components/ha-energy-battery-settings";
import "./components/ha-energy-gas-settings";
import "./components/ha-energy-water-settings";
import "./components/ha-energy-suggestions";
import "../../../components/ha-dropdown";
import "../../../components/ha-dropdown-item";
import "../../../components/ha-svg-icon";
declare class HaConfigEnergy extends LitElement {
    hass: HomeAssistant;
    narrow: boolean;
    isWide: boolean;
    route: Route;
    private _info?;
    private _preferences?;
    private _validationResult?;
    private _error?;
    private _statsMetadata?;
    private _dismissedSuggestions;
    private _showDismissedSuggestions;
    private get _currTab();
    protected willUpdate(changedProperties: PropertyValues<this>): void;
    protected firstUpdated(): void;
    protected render(): TemplateResult | typeof nothing;
    private _renderTabContent;
    private _renderEditorPage;
    private _fetchConfig;
    private _prefsChanged;
    private _fetchMetaData;
    private _dismissedSuggestionsChanged;
    private _toggleDismissedSuggestions;
    private _customise;
    private _downloadDiagnostics;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-config-energy": HaConfigEnergy;
    }
}
export {};
