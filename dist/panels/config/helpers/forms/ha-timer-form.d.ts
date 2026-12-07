import type { CSSResultGroup } from "lit";
import { LitElement, nothing } from "lit";
import "../../../../components/ha-checkbox";
import "../../../../components/ha-duration-input";
import "../../../../components/ha-icon-picker";
import "../../../../components/input/ha-input";
import type { Timer } from "../../../../data/timer";
declare class HaTimerForm extends LitElement {
    private _localize;
    new: boolean;
    disabled: boolean;
    private _item?;
    private _name;
    private _icon;
    private _duration;
    private _duration_data;
    private _restore;
    private _focusElement?;
    set item(item: Timer);
    focus(): void;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    private _valueChanged;
    private _toggleRestore;
    private _setDurationData;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-timer-form": HaTimerForm;
    }
}
export {};
