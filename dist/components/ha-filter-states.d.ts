import type { ContextType } from "@lit/context";
import type { CSSResultGroup } from "lit";
import { LitElement, nothing } from "lit";
import { internationalizationContext } from "../data/context";
import "./ha-expansion-panel";
import "./ha-icon";
import "./ha-icon-button";
import "./ha-svg-icon";
import "./item/ha-list-item-option";
import "./list/ha-list-selectable";
export interface FilterStateOption {
    value: any;
    label?: string;
    /** An icon name, like `mdi:eye` */
    icon?: string;
    /** An icon path, like `mdiEye` */
    iconPath?: string;
}
export declare class HaFilterStates extends LitElement {
    protected _i18n: ContextType<typeof internationalizationContext>;
    label?: string;
    value?: string[];
    states?: FilterStateOption[];
    narrow: boolean;
    expanded: boolean;
    private _content;
    private _panel;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    private _expandedChanged;
    private _handleItemToggled;
    private _clearFilter;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-filter-states": HaFilterStates;
    }
}
