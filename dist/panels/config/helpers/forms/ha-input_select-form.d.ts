import type { CSSResultGroup } from "lit";
import { LitElement, nothing } from "lit";
import "../../../../components/ha-button";
import "../../../../components/ha-icon-button";
import "../../../../components/ha-icon-picker";
import "../../../../components/ha-sortable";
import "../../../../components/ha-svg-icon";
import "../../../../components/input/ha-input";
import "../../../../components/item/ha-list-item-base";
import "../../../../components/list/ha-list-base";
import type { InputSelect } from "../../../../data/input_select";
declare class HaInputSelectForm extends LitElement {
    private _localize;
    new: boolean;
    disabled: boolean;
    private _item?;
    private _name;
    private _icon;
    private _options;
    private _optionInput?;
    private _focusElement?;
    private _optionMoved;
    private _optionKeydown;
    private _moveOption;
    set item(item: InputSelect);
    focus(): void;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    private _handleKeyAdd;
    private _addOption;
    private _removeOption;
    private _valueChanged;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-input_select-form": HaInputSelectForm;
    }
}
export {};
