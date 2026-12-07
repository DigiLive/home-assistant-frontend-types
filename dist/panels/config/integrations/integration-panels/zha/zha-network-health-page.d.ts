import type { CSSResultGroup, PropertyValues, TemplateResult } from "lit";
import { LitElement } from "lit";
import "../../../../../components/ha-alert";
import "../../../../../components/ha-button";
import "../../../../../components/ha-card";
import "../../../../../components/ha-icon-next";
import "../../../../../components/ha-relative-time";
import "../../../../../components/ha-spinner";
import "../../../../../components/ha-state-icon";
import "../../../../../components/ha-svg-icon";
import "../../../../../components/item/ha-list-item-base";
import "../../../../../components/item/ha-list-item-button";
import "../../../../../components/list/ha-list-base";
import "../../../../../components/list/ha-list-nav";
import "../../../../../layouts/hass-subpage";
import type { Route } from "../../../../../types";
declare class ZHANetworkHealthPage extends LitElement {
    route: Route;
    narrow: boolean;
    private _i18n;
    private _api;
    private _haDevices;
    private _areas;
    /** The full registry, as the display registry leaves out disabled entities. */
    private _entityReg?;
    private _devices?;
    /**
     * The entities of all ZHA devices, whose states the page reads. Read by
     * consumeEntityStates through its path, hence not private.
     */
    protected _entityIds: string[];
    private _states?;
    private _updatedAt?;
    private _error?;
    private _refreshInterval?;
    connectedCallback(): void;
    disconnectedCallback(): void;
    protected firstUpdated(changedProperties: PropertyValues<this>): void;
    private _loadDevices;
    private _fetchDevices;
    private _startRefresh;
    private _stopRefresh;
    private _refreshDevices;
    /**
     * The devices the page reports on. A disabled device was switched off on
     * purpose, so it is left out of the snapshot as well as the findings.
     */
    private _activeDevices;
    /** Built once per device list rather than per rendered row. */
    private _parentByIeee;
    /**
     * Built from the full device list: the coordinator is the parent of many
     * devices, so its neighbour table counts too.
     */
    private _links;
    private _devicesWithEntities;
    private _entityRegById;
    private _readings;
    private _deviceName;
    private _areaName;
    /** The finding a subpage shows, taken from the path below the page. */
    private get _subpage();
    protected render(): TemplateResult;
    private _renderContent;
    private _renderBar;
    private _renderSnapshotCard;
    private _renderAttentionCard;
    /** The entity that best stands for the device, for its icon. */
    private _primaryState;
    private _renderAttentionDevice;
    private _renderWorthALookCard;
    private _renderSubpage;
    /** A device row with the value of its finding in front of the chevron. */
    private _renderValueDevice;
    private _sorted;
    static get styles(): CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "zha-network-health-page": ZHANetworkHealthPage;
    }
}
export {};
