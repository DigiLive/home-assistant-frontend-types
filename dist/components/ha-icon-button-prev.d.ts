import type { TemplateResult } from "lit";
import { LitElement } from "lit";
import "./ha-icon-button";
export declare class HaIconButtonPrev extends LitElement {
    disabled: boolean;
    label?: string;
    href?: string;
    target?: "_blank" | "_parent" | "_self" | "_top";
    rel?: string;
    download?: string;
    static shadowRootOptions: ShadowRootInit;
    private _icon;
    private _localize;
    protected render(): TemplateResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-icon-button-prev": HaIconButtonPrev;
    }
}
