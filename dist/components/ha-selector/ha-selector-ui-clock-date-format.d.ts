import type { PropertyValues } from "lit";
import { LitElement } from "lit";
import type { UiClockDateFormatSelector } from "../../data/selector";
import "../ha-clock-date-format-picker";
import "../ha-select";
export declare class HaSelectorUiClockDateFormat extends LitElement {
    selector: UiClockDateFormatSelector;
    value?: string | string[];
    label?: string;
    helper?: string;
    disabled: boolean;
    required: boolean;
    private _i18n;
    private _hassConfig;
    private _custom;
    protected willUpdate(changedProperties: PropertyValues<this>): void;
    private get _mode();
    private _options;
    protected render(): import("lit-html").TemplateResult<1>;
    private _modeSelected;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-selector-ui_clock_date_format": HaSelectorUiClockDateFormat;
    }
}
