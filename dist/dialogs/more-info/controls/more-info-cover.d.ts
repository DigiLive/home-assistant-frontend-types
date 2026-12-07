import type { CSSResultGroup, PropertyValues } from "lit";
import { LitElement, nothing } from "lit";
import "../../../components/ha-icon-button-group";
import "../../../components/ha-icon-button-toggle";
import type { CoverEntity } from "../../../data/cover";
import type { ExtEntityRegistryEntry } from "../../../data/entity/entity_registry";
import "../../../state-control/cover/ha-state-control-cover";
import "../components/covers/ha-more-info-cover-buttons";
import "../components/covers/ha-more-info-cover-favorite-positions";
import "../components/ha-more-info-state-header";
declare class MoreInfoCover extends LitElement {
    private _formatters;
    private _localize;
    private _api;
    stateObj?: CoverEntity;
    entry?: ExtEntityRegistryEntry | null;
    editMode?: boolean;
    private _mode;
    private _drag?;
    private _requests;
    protected willUpdate(changedProps: PropertyValues<this>): void;
    private _setMode;
    private _handleCommand;
    private _handleDrag;
    private _formatValue;
    private _hint;
    private _dragText;
    private _stateText;
    private _dragHint;
    private _requestHint;
    private _showFavorites;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "more-info-cover": MoreInfoCover;
    }
}
export {};
