import WaSkeleton from "@home-assistant/webawesome/dist/components/skeleton/skeleton";
import type { CSSResultGroup, PropertyValues } from "lit";
/**
 * Placeholder shown while content loads. Sized by its container unless a
 * more specific variant such as `ha-skeleton-text` or `ha-skeleton-icon` is used.
 *
 * A soft wave sweeps across it by default. It's one slanted wave across all
 * the skeletons on the page, from the top corner of the content on the side
 * text starts from to the opposite bottom corner: each skeleton shows its
 * own slice of it, and all of them run in step, so the wave flows from one
 * skeleton into the next, and a skeleton added later joins mid-sweep instead
 * of starting over. Each sweep starts as the last one leaves the content.
 *
 * @cssprop --ha-skeleton-color - The fill color. Defaults to `var(--ha-color-fill-neutral-normal-resting)`.
 * @cssprop --ha-skeleton-sheen-color - The sheen color when `effect="sheen"`. Defaults to `var(--ha-color-fill-neutral-normal-hover)`.
 * @cssprop --ha-skeleton-border-radius - The corner radius. Defaults to `var(--ha-border-radius-sm)`.
 * @cssprop --ha-skeleton-duration - How long one sweep across the skeletons takes when `effect="sheen"`. Defaults to `3s`.
 */
export declare class HaSkeleton extends WaSkeleton {
    effect: WaSkeleton["effect"];
    private static _waving;
    private static _trackFrame?;
    private _indicator?;
    private _wave?;
    private _resizeObserver?;
    /**
     * Lay the one track the wave runs along over the content: the box around
     * all the skeletons, so no time goes on empty space around them. The wave
     * leans, so it enters at the box's top corner and has to travel further,
     * by the box's height times the slant, to clear the opposite bottom
     * corner. It's measured again whenever a skeleton comes, goes or changes
     * size, and at the end of each sweep, so it follows the layout as it moves.
     */
    private static _scheduleTrack;
    connectedCallback(): void;
    disconnectedCallback(): void;
    render(): import("lit-html").TemplateResult<1>;
    protected updated(changedProperties: PropertyValues<this>): void;
    private _placeWave;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-skeleton": HaSkeleton;
    }
}
