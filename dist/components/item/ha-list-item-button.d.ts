import type { CSSResultGroup, TemplateResult } from "lit";
import "../ha-ripple";
import { HaListItemBase } from "./ha-list-item-base";
/**
 * @element ha-list-item-button
 * @extends {HaListItemBase}
 *
 * @summary
 * Interactive list row. Renders an inner `<a>` when `href` is set, otherwise
 * a `<button>`. The full row is the hit target. When placed in a list using
 * roving tabindex, the host is the tab stop and the inner element carries
 * `tabindex="-1"`. For a non-interactive row, use `ha-list-item-base`.
 *
 * Only the headline and supporting text are rendered inside the `<a>` or
 * `<button>`, and its hit area is stretched over the whole row. The `start`
 * and `end` slots sit next to it, so controls placed there stay separate
 * controls for assistive technology. Slotted elements are raised above the
 * stretched hit area, except for icons, badges, plain text and empty dividers
 * without `tabindex`, so clicks and hover on those reach the row. To keep such
 * an element clickable on its own, like a drag handle, give it `z-index: 1`.
 *
 * Subclasses customize the row with `_renderStart()`, `_renderContent()` and
 * `_renderEnd()`. `_renderInner()` is not used.
 *
 * @csspart base - The row container.
 * @csspart control - The inner `<a>` or `<button>`.
 * @csspart ripple - The ripple effect element.
 *
 * @attr {string} href - URL. When set, renders an `<a>` instead of a `<button>`.
 * @attr {string} target - Anchor `target` attribute (requires `href`).
 * @attr {string} rel - Anchor `rel` attribute (requires `href`).
 * @attr {string} download - Anchor `download` attribute (requires `href`).
 */
export declare class HaListItemButton extends HaListItemBase {
    interactive: boolean;
    href?: string;
    target?: string;
    rel?: string;
    download?: string;
    private _item?;
    activate(): void;
    protected render(): TemplateResult;
    protected _renderBase(content: TemplateResult): TemplateResult;
    /** Renders the native `<a>` or `<button>` around the row content. */
    protected _renderControl(content: TemplateResult): TemplateResult;
    private _renderRipple;
    private _handleBaseClick;
    static styles: CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-list-item-button": HaListItemButton;
    }
}
