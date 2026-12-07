import "@home-assistant/webawesome/dist/components/popover/popover";
import type { PropertyValues } from "lit";
import { LitElement } from "lit";
import type { HaEntityPickerEntityFilterFunc } from "../data/entity/entity";
import { type HassServiceTargetWithExclude, type TargetItem } from "../data/target";
import type { HaDevicePickerDeviceFilterFunc } from "./device/ha-device-picker";
import "./ha-button";
import "./ha-generic-picker";
import "./ha-svg-icon";
import "./ha-tree-indicator";
import "./list/ha-list-base";
import "./target-picker/ha-target-picker-item-group";
import "./target-picker/ha-target-picker-item-row";
export declare class HaTargetPicker extends LitElement {
    value?: HassServiceTargetWithExclude;
    helper?: string;
    createDomains?: string[];
    primaryEntitiesOnly?: boolean;
    /**
     * Show only targets with entities from specific domains.
     * @type {Array}
     * @attr include-domains
     */
    includeDomains?: string[];
    /**
     * Show only targets with entities of these device classes.
     * @type {Array}
     * @attr include-device-classes
     */
    includeDeviceClasses?: string[];
    deviceFilter?: HaDevicePickerDeviceFilterFunc;
    entityFilter?: HaEntityPickerEntityFilterFunc;
    /**
     * Entities that pass the filters the page currently has on. Narrows the
     * counts, unlike `entityFilter`, which says what can be picked at all.
     */
    activeFilter?: (entityId: string) => boolean;
    disabled: boolean;
    /**
     * Offer to exclude things from the target again, stored in `exclude`.
     * Exclusions already in the value are shown either way.
     */
    allowExclude: boolean;
    private _selectedSection?;
    private _excludeSection?;
    private _replaceTarget?;
    private _replaceTargetAnchor?;
    private _configEntryLookup;
    private _compositeSplits?;
    private _loadingCompositeSplits;
    private _labelRegistry;
    private _states;
    private _pendingEntityLoaded;
    private _registries;
    private _i18n;
    private _darkMode?;
    private _config?;
    private _api?;
    private _connection?;
    private _brandsAccessToken?;
    private _picker?;
    private _excludePicker?;
    private _newTarget?;
    private _exclusions;
    private _getDevicesMemoized;
    private _getLabelsMemoized;
    private _getEntitiesMemoized;
    private _getAreasAndFloorsMemoized;
    private get _showEntityId();
    private _fuseIndexes;
    private _pendingEntityId?;
    willUpdate(changedProps: PropertyValues): void;
    private _createFuseIndex;
    protected render(): import("lit-html").TemplateResult<1>;
    private _renderValueGroups;
    private _renderExclusionList;
    private _renderItems;
    private _renderPicker;
    private _sections;
    private _openExcludePicker;
    private _excludePicked;
    private _handleRemoveExclusion;
    private _openDetails;
    private _excludePickerHidden;
    private _excludePickerIncludedDevices;
    private _excludeEntityFilter;
    private _getExcludeItems;
    private _targetPicked;
    private _replaceTargetItem;
    private _addTarget;
    private _replaceTargetInValue;
    private _addTargetToValue;
    private _createNewDomainElement;
    private _handleRemove;
    private _handleReplace;
    private _handlePickerClosed;
    private _removeItem;
    private _withoutOrphanExclude;
    private _getItems;
    private _getItemsMemoized;
    private _filterGroup;
    private _getAdditionalItems;
    private _getCreateItems;
    private _loadConfigEntries;
    private _loadCompositeSplits;
    private _handleMigrate;
    private _rowRenderer;
    private _renderRow;
    private _noTargetFoundLabel;
    private _sortBySortingLabel;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-target-picker": HaTargetPicker;
    }
    interface HASSDomEvents {
        "remove-target-item": TargetItem;
        "replace-target-item": TargetItem;
        "migrate-target-item": {
            id: string;
            replacements: string[];
        };
        "remove-target-group": string;
        "remove-target-exclusion": TargetItem;
    }
}
