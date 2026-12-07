import TabGroup from "@home-assistant/webawesome/dist/components/tab-group/tab-group";
import { type CSSResultGroup, type PropertyValues } from "lit";
export declare class HaTabGroup extends TabGroup {
    private _dragScrollController;
    tabTag: string;
    tabOnly: boolean;
    /**
     * Allow reordering tabs by dragging or with Alt+ArrowUp/ArrowDown. Fires
     * `item-moved`; the owner applies the new order.
     */
    sortable: boolean;
    /** Drag handle that starts a touch drag without the long press. */
    handleSelector?: string;
    private _sortable?;
    private _sortPlaceholder?;
    connectedCallback(): void;
    disconnectedCallback(): void;
    protected updated(changedProperties: PropertyValues<this>): void;
    private _createSortable;
    private _destroySortable;
    private _handleTouchStart;
    private _handleSortableStart;
    private _removeRtlAutoScrollListeners;
    private _unblockRtlAutoScroll;
    private _handleSortableEnd;
    private _handleSortableUpdate;
    private _handleKeyDown;
    private _moveTabWithKeyboard;
    protected handleClick(event: MouseEvent): void;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-tab-group": HaTabGroup;
    }
}
