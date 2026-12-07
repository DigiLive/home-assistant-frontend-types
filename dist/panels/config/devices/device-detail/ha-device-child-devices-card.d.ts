import { LitElement, nothing } from "lit";
import "../../../../components/ha-card";
import "../../../../components/ha-icon-next";
import "../../../../components/item/ha-list-item-button";
import "../../../../components/list/ha-list-nav";
import type { EntityRegistryEntry } from "../../../../data/entity/entity_registry";
import type { HomeAssistant } from "../../../../types";
export declare class HaDeviceChildDevicesCard extends LitElement {
    hass: HomeAssistant;
    deviceId: string;
    _showAll: boolean;
    _entityReg: EntityRegistryEntry[];
    private _entityCounts;
    private _childDevices;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    private _toggleShowAll;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-device-child-devices-card": HaDeviceChildDevicesCard;
    }
}
