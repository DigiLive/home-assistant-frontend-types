import "@home-assistant/webawesome/dist/components/divider/divider";
import type { TemplateResult } from "lit";
import { LitElement } from "lit";
import "../../../components/ha-button";
import "../../../components/ha-icon-next";
import "../../../components/ha-svg-icon";
import "../../../components/item/ha-list-item-button";
import "../../../components/list/ha-list-base";
import type { DataEntryFlowProgress } from "../../../data/data_entry_flow";
import type { Brand, Brands, Integration } from "../../../data/integrations";
import type { HomeAssistant } from "../../../types";
import "./ha-integration-list-item";
export declare const standardToDomain: {
    readonly zigbee: "zha";
    readonly zwave: "zwave_js";
};
export declare class HaDomainIntegrations extends LitElement {
    hass: HomeAssistant;
    domain: string;
    integration?: Brand | Integration;
    flowsInProgress?: DataEntryFlowProgress[];
    navigateToResult: boolean;
    showManageLink: boolean;
    boxed: boolean;
    /** An integration with more than one discovered device gets one row. */
    groupFlows: boolean;
    /** Names integrations that have no translated title, like most that aren't set up. */
    brands?: Brands;
    private _flowGroups;
    protected render(): TemplateResult<1>;
    focusFlowGroup(domain: string): Promise<void>;
    private _renderFlowGroups;
    private _renderFlow;
    private _domainName;
    private _renderIcon;
    private _flowGroupPicked;
    private _integrationPicked;
    private _flowInProgressPicked;
    private _manageDiscovered;
    private _standardPicked;
    static styles: import("lit").CSSResult[];
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-domain-integrations": HaDomainIntegrations;
    }
    interface HASSDomEvents {
        "discovered-group-picked": {
            domain: string;
        };
    }
}
