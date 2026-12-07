import type { CSSResultGroup, PropertyValues, TemplateResult } from "lit";
import { LitElement } from "lit";
import "../../../../../components/buttons/ha-progress-button";
import "../../../../../components/device/ha-device-picker";
import type { ZHADevice } from "../../../../../data/zha";
import type { HomeAssistant } from "../../../../../types";
export declare class ZHADeviceBindingControl extends LitElement {
    hass?: HomeAssistant;
    device?: ZHADevice;
    bindableDevices: ZHADevice[];
    private _deviceToBind?;
    private _bindingOperationInProgress;
    protected updated(changedProperties: PropertyValues<this>): void;
    protected render(): TemplateResult;
    private _filterBindableDevices;
    private _bindTargetChanged;
    private _onBindDevicesClick;
    private _onUnbindDevicesClick;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "zha-device-binding-control": ZHADeviceBindingControl;
    }
}
