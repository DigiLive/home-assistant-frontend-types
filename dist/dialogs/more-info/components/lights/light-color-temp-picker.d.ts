import type { CSSResultGroup, PropertyValues } from "lit";
import { LitElement, nothing } from "lit";
import "../../../../components/ha-control-slider";
import type { LightColor, LightEntity } from "../../../../data/light";
declare global {
    interface HASSDomEvents {
        "color-changed": LightColor;
    }
}
export declare const generateColorTemperatureGradient: (min: number, max: number) => string;
declare class LightColorTempPicker extends LitElement {
    private _api;
    private _i18n;
    stateObj: LightEntity;
    private _ctPickerValue?;
    private _isInteracting?;
    private _pendingSync;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    private _generateTemperatureGradient;
    private _updateSliderValues;
    willUpdate(changedProps: PropertyValues<this>): void;
    private _ctColorCursorMoved;
    private _throttleUpdateColorTemp;
    private _ctColorChanged;
    private _updateColorTemp;
    private _applyColor;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "light-color-temp-picker": LightColorTempPicker;
    }
}
export {};
