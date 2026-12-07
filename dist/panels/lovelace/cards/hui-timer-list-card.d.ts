import type { PropertyValues } from "lit";
import { LitElement, nothing } from "lit";
import "../../../components/ha-card";
import "../../../components/timer-list/ha-timer-list";
import type { HomeAssistant } from "../../../types";
import type { LovelaceCard } from "../types";
import type { TimerListCardConfig } from "./types";
export declare class HuiTimerListCard extends LitElement implements LovelaceCard {
    static getConfigForm(): Promise<import("../types").LovelaceConfigForm>;
    static getStubConfig(hass: HomeAssistant, entities: string[], entitiesFallback: string[]): TimerListCardConfig;
    private _config?;
    private _stateObj?;
    private _localize;
    private _hassConfig;
    private _themes;
    getCardSize(): number;
    setConfig(config: TimerListCardConfig): void;
    protected updated(changedProps: PropertyValues): void;
    protected render(): typeof nothing | import("lit-html").TemplateResult<1>;
    static styles: import("lit").CSSResult;
}
declare global {
    interface HTMLElementTagNameMap {
        "hui-timer-list-card": HuiTimerListCard;
    }
}
