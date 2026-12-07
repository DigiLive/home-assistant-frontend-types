import { LitElement } from "lit";
/**
 * @element ha-integration-list-title
 * @summary Title above a group of integration cards, like a brand's name.
 * @slot - The title text.
 */
export declare class HaIntegrationListTitle extends LitElement {
    protected render(): import("lit-html").TemplateResult<1>;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-integration-list-title": HaIntegrationListTitle;
    }
}
