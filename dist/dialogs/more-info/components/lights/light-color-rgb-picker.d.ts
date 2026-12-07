import type { CSSResultGroup, PropertyValues } from "lit";
import { LitElement, nothing } from "lit";
import "../../../../components/ha-hs-color-picker";
import "../../../../components/ha-icon";
import "../../../../components/ha-labeled-slider";
import type { LightColor, LightEntity } from "../../../../data/light";
declare global {
    interface HASSDomEvents {
        "color-changed": LightColor;
    }
}
declare class LightRgbColorPicker extends LitElement {
    private _api;
    private _localize;
    stateObj: LightEntity;
    private _cwSliderValue?;
    private _wwSliderValue?;
    private _wvSliderValue?;
    private _colorBrightnessSliderValue?;
    private _brightnessAdjusted?;
    private _hsPickerValue?;
    private _isInteracting?;
    private _pendingSync;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    private _updateBrightnessAdjusted;
    private _updateSliderValues;
    willUpdate(changedProps: PropertyValues): void;
    private _hsColorCursorMoved;
    private _throttleUpdateColor;
    private _updateColor;
    private _nativeColorChanged;
    private _hsColorChanged;
    private _wvSliderChanged;
    private _applyColor;
    private _colorBrightnessSliderChanged;
    private _adjustColorBrightness;
    private _setRgbWColor;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "light-color-rgb-picker": LightRgbColorPicker;
    }
}
export {};
