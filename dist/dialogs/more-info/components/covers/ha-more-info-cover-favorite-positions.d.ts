import type { PropertyValues, TemplateResult } from "lit";
import { LitElement, nothing } from "lit";
import "../../../../components/ha-control-button";
import type { CoverControlMode, CoverEntity } from "../../../../data/cover";
import type { ExtEntityRegistryEntry } from "../../../../data/entity/entity_registry";
import "../ha-more-info-favorites";
export declare class HaMoreInfoCoverFavoritePositions extends LitElement {
    private _api;
    private _localize;
    private _user;
    stateObj: CoverEntity;
    entry?: ExtEntityRegistryEntry | null;
    editMode?: boolean;
    mode: CoverControlMode;
    private _favorites;
    protected willUpdate(changedProps: PropertyValues<this>): void;
    private _localizeFavorite;
    private _setFavorites;
    private _applyFavorite;
    private _promptFavoriteValue;
    private _addFavorite;
    private _editFavorite;
    private _deleteFavorite;
    private _favoriteButtonRenderer;
    private _deleteLabel;
    private _handleFavoriteAction;
    private _handleFavoriteMoved;
    private _handleFavoriteDelete;
    private _handleFavoriteAdd;
    private _handleFavoriteDone;
    protected render(): TemplateResult | typeof nothing;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-more-info-cover-favorite-positions": HaMoreInfoCoverFavoritePositions;
    }
}
