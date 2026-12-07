import type { CSSResultGroup } from "lit";
import { LitElement, nothing } from "lit";
import "../../../../components/ha-expansion-panel";
import "../../../../components/ha-icon-picker";
import "../../../../components/ha-switch";
import "../../../../components/input/ha-input";
import type { Counter } from "../../../../data/counter";
declare class HaCounterForm extends LitElement {
    private _localize;
    new: boolean;
    disabled: boolean;
    private _item?;
    private _name;
    private _icon;
    private _maximum?;
    private _minimum?;
    private _restore?;
    private _initial?;
    private _step?;
    private _focusElement?;
    set item(item: Counter);
    focus(): void;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    private _valueChanged;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-counter-form": HaCounterForm;
    }
}
export {};
