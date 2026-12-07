import type { TemplateResult } from "lit";
import { LitElement } from "lit";
import "../../components/item/ha-list-item-switch";
import type { HomeAssistant } from "../../types";
declare class HaEnableShortcutsRow extends LitElement {
    hass: HomeAssistant;
    protected render(): TemplateResult;
    private _checkedChanged;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-enable-shortcuts-row": HaEnableShortcutsRow;
    }
}
export {};
