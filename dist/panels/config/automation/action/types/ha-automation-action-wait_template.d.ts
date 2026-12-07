import { LitElement } from "lit";
import type { WaitAction } from "../../../../../data/script";
import type { HomeAssistant } from "../../../../../types";
import type { ActionElement } from "../ha-automation-action-row";
import "../../../../../components/ha-form/ha-form";
export declare class HaWaitAction extends LitElement implements ActionElement {
    private readonly _fieldErrors;
    hass: HomeAssistant;
    action: WaitAction;
    disabled: boolean;
    static get defaultConfig(): WaitAction;
    private _schema;
    protected render(): import("lit-html").TemplateResult<1>;
    private _computeLabelCallback;
    private _formValueChanged;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-automation-action-wait_template": HaWaitAction;
    }
}
