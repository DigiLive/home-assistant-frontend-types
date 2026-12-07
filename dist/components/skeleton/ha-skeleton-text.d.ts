import type { CSSResultGroup } from "lit";
import { HaSkeleton } from "./ha-skeleton";
/**
 * Placeholder for a line of text, matching the tile secondary text skeleton.
 * It takes the height of the surrounding line, so swapping it for the text
 * doesn't move anything, and draws a thinner bar in the middle of it. Set
 * `width` in CSS to fit the expected text.
 *
 * @cssprop --ha-skeleton-text-width - The width of the placeholder. Defaults to `140px`.
 */
export declare class HaSkeletonText extends HaSkeleton {
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-skeleton-text": HaSkeletonText;
    }
}
