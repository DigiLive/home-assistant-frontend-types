import "@home-assistant/webawesome/dist/components/divider/divider";
import type { CSSResultGroup, TemplateResult } from "lit";
import { LitElement } from "lit";
import type { ConfigPath } from "../../../common/util/config-path";
import "../../../components/ha-dropdown";
import "../../../components/ha-dropdown-item";
import "../../../components/ha-icon-button";
import "../../../components/ha-svg-icon";
import "../../../components/ha-tooltip";
import type { HomeAssistant } from "../../../types";
import type { Lovelace } from "../types";
export declare class HuiSectionEditMode extends LitElement {
    hass: HomeAssistant;
    lovelace: Lovelace;
    path: ConfigPath;
    isStrategy: boolean;
    private _clipboard?;
    protected render(): TemplateResult;
    private _handleDropdownSelect;
    private _editSection;
    private _convertToManual;
    private _duplicateSection;
    private _getSection;
    private _copySection;
    private _cutSection;
    private _pasteSection;
    private _deleteSection;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "hui-section-edit-mode": HuiSectionEditMode;
    }
}
