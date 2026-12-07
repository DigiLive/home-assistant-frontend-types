import type { CSSResultGroup, TemplateResult } from "lit";
import { HaListItemButton } from "../item/ha-list-item-button";
import "./ha-media-browser-thumbnail";
/**
 * @element ha-media-player-browse-list-item
 * @extends {HaListItemButton}
 *
 * @summary
 * Row of the media browser list. Always reserves a graphic next to the title
 * so titles line up, and shows a thumbnail with an optional play button over
 * it. Without `interactive` the row is plain text, used for the "not shown"
 * row. The row is rendered inside the shadow root of `ha-list-virtualized`, so
 * it carries its own styles.
 *
 * @slot start - Play or pick button, shown over the thumbnail.
 * @slot headline - Title of the row.
 *
 * @csspart start - The graphic container.
 *
 * @attr {string} thumbnail - URL of the thumbnail. Shown inside the graphic.
 */
export declare class HaMediaPlayerBrowseListItem extends HaListItemButton {
    thumbnail?: string;
    protected _renderControl(content: TemplateResult): TemplateResult;
    protected _renderStart(): TemplateResult;
    static styles: CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-media-player-browse-list-item": HaMediaPlayerBrowseListItem;
    }
}
