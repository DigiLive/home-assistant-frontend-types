import { LitElement } from "lit";
import "../ha-svg-icon";
/**
 * @element ha-camera-placeholder
 *
 * @summary Shows instead of a camera's picture when there is none, like
 * while the camera is unavailable.
 */
export declare class HaCameraPlaceholder extends LitElement {
    protected render(): import("lit-html").TemplateResult<1>;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-camera-placeholder": HaCameraPlaceholder;
    }
}
