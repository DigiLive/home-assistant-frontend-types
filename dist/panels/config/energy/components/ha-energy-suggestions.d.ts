import type { CSSResultGroup, PropertyValues, TemplateResult } from "lit";
import { LitElement, nothing } from "lit";
import "../../../../components/ha-alert";
import "../../../../components/ha-button";
import "../../../../components/ha-card";
import "../../../../components/ha-select";
import "../../../../components/ha-svg-icon";
import type { EnergyPreferences } from "../../../../data/energy";
import type { EnergySuggestionTab } from "../../../../data/energy_suggestions";
export declare class EnergySuggestions extends LitElement {
    preferences: EnergyPreferences;
    /** Path of the tab, the editor pages are under it */
    listPath: string;
    tab: EnergySuggestionTab;
    showDismissed: boolean;
    private _statistics?;
    private _dismissed?;
    private _pendingDismissed;
    private _pendingRestored;
    private _reportedDismissedCount?;
    private _slots;
    private _loadFailed;
    private _expanded;
    private _firstRevealedSuggestion?;
    protected _statisticIds: string[];
    private _i18n;
    private _api;
    private _connection;
    private _states;
    private _entities;
    private _devices;
    private _areas;
    private _formatters;
    private _computeSuggestions;
    private _splitSuggestions;
    private _allDismissed;
    private get _currentDismissed();
    private _unsubDismissed?;
    private _saveQueue;
    connectedCallback(): void;
    disconnectedCallback(): void;
    private _unsubscribe;
    private _load;
    protected willUpdate(changedProps: PropertyValues): void;
    protected render(): TemplateResult | typeof nothing;
    private _showMore;
    private _renderSuggestion;
    private _slotFor;
    private _slotSelected;
    private _editorHref;
    private _showMoreInfo;
    private _dismiss;
    private _dismissAll;
    private _dismissStatistics;
    private _view;
    protected updated(changedProps: PropertyValues): void;
    private _restore;
    private _saveDismissed;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-energy-suggestions": EnergySuggestions;
    }
    interface HASSDomEvents {
        "energy-suggestions-dismissed-count": {
            count: number;
        };
    }
}
