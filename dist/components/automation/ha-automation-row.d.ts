import type { TemplateResult } from "lit";
import { LitElement } from "lit";
import "../ha-icon-button";
export declare class HaAutomationRow extends LitElement {
    private _localize;
    leftChevron: boolean;
    collapsed: boolean;
    selected: boolean;
    sortSelected: boolean;
    disabled: boolean;
    buildingBlock: boolean;
    highlight?: boolean;
    dim: boolean;
    /** Makes the row a link, with the icons slot outside of it */
    href?: string;
    error: boolean;
    private _rowElement?;
    private _linkElement?;
    protected render(): TemplateResult;
    private _handleExpand;
    private _handleKeydown;
    focus(): void;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-automation-row": HaAutomationRow;
    }
    interface HASSDomEvents {
        "toggle-collapsed": undefined;
        "stop-sort-selection": undefined;
        "copy-row": undefined;
        "cut-row": undefined;
        "delete-row": undefined;
    }
}
