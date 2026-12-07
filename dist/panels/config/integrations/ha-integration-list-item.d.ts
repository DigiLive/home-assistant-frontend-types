import type { CSSResultGroup, TemplateResult } from "lit";
import "../../../components/ha-domain-icon";
import "../../../components/ha-icon";
import "../../../components/ha-icon-next";
import "../../../components/ha-label";
import "../../../components/ha-svg-icon";
import "../../../components/ha-tooltip";
import { HaListItemButton } from "../../../components/item/ha-list-item-button";
import type { IntegrationListItem } from "./add-integration-list";
export declare class HaIntegrationListItem extends HaListItemButton {
    integration: IntegrationListItem;
    card: boolean;
    opensFlow: boolean;
    discovered: boolean;
    private _localize;
    protected _renderStart(): TemplateResult;
    protected _renderContent(): TemplateResult;
    protected _renderEnd(): TemplateResult;
    static styles: CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        "ha-integration-list-item": HaIntegrationListItem;
    }
}
